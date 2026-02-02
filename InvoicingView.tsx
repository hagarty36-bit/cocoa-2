
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { findBestMatch } from '../utils/inventoryLookup';

const STORAGE_PREFIX = 'cocoa_v5_';

interface InvoiceLineItem {
  description: string;
  quantity: number;
  unitPrice: number;
  taxType: string;
  accountCode: string;
  matchedItemCode?: string;
  isMatched: boolean;
}

interface InvoiceData {
  id: string;
  supplier: string;
  supplierEmail?: string;
  supplierAddress?: {
    line1?: string;
    line2?: string;
    line3?: string;
    line4?: string;
    city?: string;
    region?: string;
    postalCode?: string;
    country?: string;
  };
  invoiceNumber: string;
  total: number;
  date: string;
  dueDate: string;
  lineItems: InvoiceLineItem[];
}

const InvoicingView: React.FC = () => {
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [currentInvoice, setCurrentInvoice] = useState<InvoiceData | null>(null);
  const [showConfig, setShowConfig] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [batch, setBatch] = useState<InvoiceData[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_PREFIX}invoice_batch`);
    return saved ? JSON.parse(saved) : [];
  });

  const [config, setConfig] = useState({
    defaultAccount: localStorage.getItem(`${STORAGE_PREFIX}default_account`) || '500',
    currency: localStorage.getItem(`${STORAGE_PREFIX}default_currency`) || 'AUD'
  });

  useEffect(() => {
    localStorage.setItem(`${STORAGE_PREFIX}invoice_batch`, JSON.stringify(batch));
  }, [batch]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const resultStr = event.target?.result as string;
      const mimeMatch = resultStr.match(/^data:(.*);base64,/);
      const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
      const base64 = resultStr.split(',')[1];
      setImage(resultStr);
      performExtraction(base64, mimeType);
    };
    reader.readAsDataURL(file);
  };

  const performExtraction = async (base64Data: string, mimeType: string) => {
    setIsAnalysing(true);
    try {
      // Ensure the SDK is initialized inside the scope to reliably access env variables
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          {
            parts: [
              { inlineData: { mimeType, data: base64Data } },
              { text: `Extract data from this invoice for a Xero CSV Import.
              Fields:
              - Supplier Name (ContactName)
              - Supplier Email
              - Supplier Address components
              - Invoice Number
              - Invoice Date (YYYY-MM-DD)
              - Due Date (YYYY-MM-DD)
              - Total Gross Amount
              - Line Items: Description, Quantity, Unit Price` }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              supplier: { type: Type.STRING },
              supplierEmail: { type: Type.STRING },
              supplierAddress: {
                type: Type.OBJECT,
                properties: {
                  line1: { type: Type.STRING },
                  city: { type: Type.STRING },
                  region: { type: Type.STRING },
                  postalCode: { type: Type.STRING }
                }
              },
              invoiceNumber: { type: Type.STRING },
              total: { type: Type.NUMBER },
              date: { type: Type.STRING },
              dueDate: { type: Type.STRING },
              lineItems: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    description: { type: Type.STRING },
                    quantity: { type: Type.NUMBER },
                    unitPrice: { type: Type.NUMBER }
                  },
                  required: ["description", "quantity", "unitPrice"]
                }
              }
            },
            required: ["supplier", "invoiceNumber", "total", "date", "lineItems"]
          }
        }
      });

      const result = JSON.parse(response.text || '{}');
      
      const mappedItems = result.lineItems.map((item: any) => {
        const match = findBestMatch(item.description);
        return {
          ...item,
          accountCode: match ? match.account : config.defaultAccount,
          taxType: match ? match.taxRate : 'GST on Expenses',
          matchedItemCode: match?.code,
          isMatched: !!match
        };
      });

      setCurrentInvoice({
        ...result,
        lineItems: mappedItems,
        id: Math.random().toString(36).substr(2, 9)
      });
    } catch (error) {
      console.error("AI Error:", error);
      alert("Invoice analysis failed. Please verify your connection and image clarity.");
    } finally {
      setIsAnalysing(false);
    }
  };

  const addToBatch = () => {
    if (!currentInvoice) return;
    setBatch(prev => [...prev, currentInvoice]);
    setCurrentInvoice(null);
    setImage(null);
  };

  const removeFromBatch = (id: string) => {
    setBatch(prev => prev.filter(inv => inv.id !== id));
  };

  const exportDailyCSV = () => {
    if (batch.length === 0) return;
    const headers = [
      "*ContactName", "EmailAddress", "POAddressLine1", "POAddressLine2", "POAddressLine3", "POAddressLine4", 
      "POCity", "PORegion", "POPostalCode", "POCountry", "*InvoiceNumber", "*InvoiceDate", "*DueDate", 
      "InventoryItemCode", "Description", "*Quantity", "*UnitAmount", "*AccountCode", "*TaxType", 
      "TrackingName1", "TrackingOption1", "TrackingName2", "TrackingOption2", "Currency"
    ];

    const rows: string[] = [];
    batch.forEach(inv => {
      inv.lineItems.forEach(item => {
        const row = new Array(headers.length).fill("");
        row[0] = `"${inv.supplier}"`;
        row[1] = inv.supplierEmail ? `"${inv.supplierEmail}"` : "";
        row[2] = inv.supplierAddress?.line1 ? `"${inv.supplierAddress.line1}"` : "";
        row[10] = `"${inv.invoiceNumber}"`;
        row[11] = inv.date;
        row[12] = inv.dueDate;
        row[13] = item.matchedItemCode ? `"${item.matchedItemCode}"` : "";
        row[14] = `"${item.description}"`;
        row[15] = item.quantity;
        row[16] = item.unitPrice;
        row[17] = `"${item.accountCode}"`;
        row[18] = `"${item.taxType}"`;
        row[23] = config.currency;
        rows.push(row.join(","));
      });
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", `Xero_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const batchTotal = batch.reduce((sum, inv) => sum + inv.total, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-1000 pb-24 px-4">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-cocoa-green tracking-tight italic">Digital Accountant</h2>
          <p className="text-stone-500 mt-2 font-medium italic">Gemini-powered SKU matching for Xero.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <button 
            onClick={exportDailyCSV}
            disabled={batch.length === 0}
            className={`flex-1 md:flex-none flex items-center justify-center gap-4 px-10 py-5 rounded-[2.5rem] font-black text-[11px] uppercase tracking-[0.3em] transition-all shadow-xl ${batch.length > 0 ? 'bg-cocoa-gold text-cocoa-green hover:scale-105' : 'bg-stone-100 text-stone-300 pointer-events-none'}`}
          >
            Export CSV ({batch.length})
          </button>
          <button onClick={() => setShowConfig(!showConfig)} className="p-6 rounded-3xl bg-white text-stone-400 hover:text-cocoa-green shadow-xl transition-all">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065z" /></svg>
          </button>
        </div>
      </header>

      {showConfig && (
        <section className="bg-white p-12 rounded-[4rem] shadow-2xl border border-stone-100 grid grid-cols-2 gap-10 animate-in slide-in-from-top-4">
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-stone-400 px-4">Default Account</label>
            <input type="text" value={config.defaultAccount} onChange={e => { setConfig({...config, defaultAccount: e.target.value}); localStorage.setItem(`${STORAGE_PREFIX}default_account`, e.target.value); }} className="w-full p-6 bg-stone-50 rounded-3xl border-none font-black text-cocoa-green shadow-inner" />
          </div>
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-stone-400 px-4">Currency</label>
            <input type="text" value={config.currency} onChange={e => { setConfig({...config, currency: e.target.value}); localStorage.setItem(`${STORAGE_PREFIX}default_currency`, e.target.value); }} className="w-full p-6 bg-stone-50 rounded-3xl border-none font-black text-cocoa-green shadow-inner" />
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          {isAnalysing ? (
            <div className="py-48 bg-white rounded-[7rem] shadow-4xl flex flex-col items-center gap-12 animate-pulse">
              <div className="w-32 h-32 border-[12px] border-cocoa-gold/10 border-t-cocoa-gold rounded-full animate-spin"></div>
              <h3 className="text-4xl font-serif font-bold text-cocoa-green italic tracking-tight">AI Audit in Progress...</h3>
            </div>
          ) : currentInvoice ? (
            <div className="bg-white p-16 rounded-[7rem] shadow-4xl border-8 border-cocoa-gold space-y-16 animate-in zoom-in-95">
                <header className="flex justify-between items-end border-b pb-10">
                   <div>
                      <h4 className="text-5xl font-serif font-bold text-cocoa-green italic">{currentInvoice.supplier}</h4>
                      <p className="text-stone-400 text-sm italic mt-1">Inv# {currentInvoice.invoiceNumber}</p>
                   </div>
                   <div className="text-right">
                      <p className="text-6xl font-black text-cocoa-green">${currentInvoice.total.toFixed(2)}</p>
                   </div>
                </header>
                <div className="space-y-4">
                  {currentInvoice.lineItems.map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-stone-50 rounded-3xl border border-transparent hover:border-cocoa-gold/30 transition-all">
                       <div className="space-y-1">
                          <p className="font-bold text-cocoa-green">{item.description}</p>
                          <div className="flex gap-2">
                             <span className="bg-cocoa-green text-cocoa-gold text-[8px] font-black px-2 py-1 rounded-lg uppercase tracking-widest">A/C: {item.accountCode}</span>
                             {item.isMatched && <span className="bg-green-500 text-white text-[8px] font-black px-2 py-1 rounded-lg uppercase tracking-widest">SKU: {item.matchedItemCode}</span>}
                          </div>
                       </div>
                       <p className="text-2xl font-black text-cocoa-green">${(item.quantity * item.unitPrice).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                   <button onClick={() => {setCurrentInvoice(null); setImage(null);}} className="flex-1 py-5 bg-stone-100 rounded-3xl font-black text-[10px] uppercase tracking-widest text-stone-400 shadow-xl">Purge</button>
                   <button onClick={addToBatch} className="flex-[2] py-5 bg-cocoa-green text-cocoa-gold rounded-3xl font-black text-[10px] uppercase tracking-widest shadow-2xl">Approve to Batch</button>
                </div>
            </div>
          ) : (
            <div className="py-48 bg-white rounded-[7rem] shadow-4xl border-4 border-dashed border-cocoa-gold/30 flex flex-col items-center text-center space-y-12">
               <div className="w-64 h-64 bg-cocoa-cream-dark rounded-[5rem] flex items-center justify-center text-cocoa-gold shadow-inner group cursor-pointer hover:bg-cocoa-gold hover:text-white transition-all duration-700" onClick={() => fileInputRef.current?.click()}>
                  <svg className="w-32 h-32" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /></svg>
               </div>
               <div className="space-y-4">
                  <h3 className="text-6xl font-serif font-bold text-cocoa-green italic">Scan Intake</h3>
                  <p className="text-stone-400 max-w-lg mx-auto italic">Automated extraction and inventory cross-referencing.</p>
               </div>
               <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileUpload} capture="environment" />
               <button onClick={() => fileInputRef.current?.click()} className="bg-cocoa-green text-cocoa-gold px-12 py-6 rounded-[2rem] font-black text-sm uppercase tracking-[0.5em] shadow-4xl hover:scale-105 transition-all">Begin Analysis</button>
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
           <div className="bg-cocoa-green p-12 rounded-[5rem] shadow-4xl text-white space-y-12 h-full flex flex-col relative overflow-hidden">
              <header className="border-b border-white/10 pb-6 text-center">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-cocoa-gold/60">Ready for Xero</p>
                <p className="text-4xl font-serif font-bold tracking-tight italic">Daily Batch</p>
              </header>
              <div className="flex-1 overflow-y-auto space-y-6 pr-2">
                 {batch.length > 0 ? (
                   batch.map((inv) => (
                     <div key={inv.id} className="bg-white/5 border border-white/10 p-6 rounded-3xl flex justify-between items-center group relative">
                        <div>
                           <p className="font-bold text-lg">{inv.supplier}</p>
                           <p className="text-[9px] font-black uppercase tracking-widest opacity-40">#{inv.invoiceNumber}</p>
                        </div>
                        <p className="text-xl font-black text-cocoa-gold">${inv.total.toFixed(2)}</p>
                        <button onClick={() => removeFromBatch(inv.id)} className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg></button>
                     </div>
                   ))
                 ) : (
                   <p className="py-20 text-center opacity-20 font-serif italic text-2xl">Batch empty.</p>
                 )}
              </div>
              <div className="space-y-6 pt-8 border-t border-white/10">
                 <div className="flex justify-between items-end">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400">Total</p>
                    <p className="text-5xl font-black text-white">${batchTotal.toFixed(2)}</p>
                 </div>
                 <button onClick={exportDailyCSV} disabled={batch.length === 0} className="w-full py-6 rounded-3xl bg-cocoa-gold font-black text-[10px] uppercase tracking-[0.5em] text-cocoa-green shadow-4xl hover:scale-105 transition-all disabled:opacity-30">Download Export File</button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicingView;
