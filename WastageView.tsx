
import React, { useState } from 'react';
import { WastageLog, User } from '../types';

interface WastageViewProps {
  onSubmit: (log: Omit<WastageLog, 'id' | 'date' | 'loggedBy'>) => void;
  logs: WastageLog[];
  currentUser: User;
}

const WastageView: React.FC<WastageViewProps> = ({ onSubmit, logs, currentUser }) => {
  const [formData, setFormData] = useState({
    item: '',
    quantity: 0,
    unit: 'Units',
    reason: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.item.trim()) {
      alert("Please specify the item name.");
      return;
    }
    if (formData.quantity <= 0) {
      alert("Please enter a valid quantity.");
      return;
    }
    if (!formData.reason.trim()) {
      alert("A specific reason is required for wastage reporting.");
      return;
    }
    
    onSubmit(formData);
    setFormData({ item: '', quantity: 0, unit: 'Units', reason: '' });
    alert("Wastage report committed.");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <section className="lg:col-span-7 space-y-8">
          <header className="px-2">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-cocoa-green tracking-tight">Loss Prevention Log</h2>
            <div className="flex items-center gap-3 mt-2">
              <div className="px-3 py-1 bg-cocoa-gold/30 rounded-full text-[9px] font-black uppercase tracking-widest text-cocoa-green">
                Strict Compliance
              </div>
              <p className="text-stone-500 font-medium italic text-sm">Every gram must be accounted for.</p>
            </div>
          </header>
          
          <form onSubmit={handleSubmit} className="bg-white p-8 md:p-14 rounded-[4rem] shadow-2xl space-y-10 border border-stone-100 relative overflow-hidden">
            {/* Staff Identifier Banner */}
            <div className="bg-cocoa-green text-cocoa-gold -mx-14 -mt-14 mb-10 px-14 py-6 flex justify-between items-center shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center font-black text-white">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.2em] opacity-60">Logging Official</p>
                    <p className="text-sm font-bold tracking-tight text-white">{currentUser.name}</p>
                  </div>
                </div>
                <p className="text-[8px] font-black uppercase tracking-widest bg-white/10 px-3 py-1 rounded-lg">Operational Audit</p>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 px-4">Disposed Item / Batch</label>
              <input 
                type="text" 
                value={formData.item}
                onChange={e => setFormData({ ...formData, item: e.target.value })}
                className="w-full p-8 bg-cocoa-cream-dark/50 rounded-4xl border-none focus:ring-4 focus:ring-cocoa-gold/20 font-bold text-cocoa-green text-xl placeholder-stone-300 shadow-inner"
                placeholder="Ex. Batch of 12 Almond Croissants..."
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 px-4">Loss Amount</label>
                <div className="relative">
                    <input 
                    type="number" 
                    step="0.01"
                    value={formData.quantity}
                    onChange={e => setFormData({ ...formData, quantity: parseFloat(e.target.value) || 0 })}
                    className="w-full p-8 bg-cocoa-cream-dark/50 rounded-4xl border-none focus:ring-4 focus:ring-cocoa-gold/20 font-black text-3xl text-cocoa-green shadow-inner"
                    />
                    <div className="absolute right-8 top-1/2 -translate-y-1/2 text-cocoa-gold font-black uppercase text-xs pointer-events-none tracking-widest">Qty</div>
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 px-4">Metric</label>
                <select 
                  value={formData.unit}
                  onChange={e => setFormData({ ...formData, unit: e.target.value })}
                  className="w-full p-8 bg-cocoa-cream-dark/50 rounded-4xl border-none focus:ring-4 focus:ring-cocoa-gold/20 font-bold text-cocoa-green appearance-none shadow-inner text-lg"
                >
                  <option value="Units">Units (pcs)</option>
                  <option value="ml">Milliliters (ml)</option>
                  <option value="g">Grams (g)</option>
                  <option value="kg">Kilograms (kg)</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 px-4">Mandatory Reason for Waste</label>
              <textarea
                value={formData.reason}
                onChange={e => setFormData({ ...formData, reason: e.target.value })}
                className="w-full p-8 rounded-4xl bg-cocoa-cream-dark/50 border-none focus:ring-4 focus:ring-cocoa-gold/20 min-h-[160px] font-medium text-stone-700 italic text-lg shadow-inner"
                placeholder="Explain why this was wasted (e.g. Expired on shelf, dropped by staff, incorrect build during peak...)"
                required
              />
              <p className="text-[9px] font-bold text-red-400 uppercase tracking-widest px-4">* Specific narrative required for all disposals.</p>
            </div>

            <button 
              type="submit"
              className="w-full bg-cocoa-green text-cocoa-gold py-8 rounded-5xl font-black text-xs uppercase tracking-[0.5em] shadow-3xl hover:bg-stone-900 hover:scale-[1.01] active:scale-95 transition-all duration-300"
            >
              Authorize Disposal Entry
            </button>
          </form>
        </section>

        <section className="lg:col-span-5 space-y-8">
          <header className="px-2">
            <h2 className="text-3xl font-serif font-bold text-cocoa-green">Historical Audit</h2>
            <p className="text-stone-500 mt-1 font-medium italic">Verified by management.</p>
          </header>
          <div className="space-y-5">
            {logs.length > 0 ? (
              [...logs].reverse().slice(0, 8).map(log => (
                <div key={log.id} className="group bg-white p-7 rounded-[2.5rem] flex flex-col gap-4 shadow-xl border border-stone-50 hover:border-cocoa-gold/40 transition-all duration-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-black text-cocoa-green text-xl leading-tight">{log.item}</p>
                      <div className="flex items-center gap-2 mt-1">
                          <div className="w-5 h-5 rounded-lg bg-cocoa-green/5 flex items-center justify-center text-[9px] font-black text-cocoa-green">
                            {log.loggedBy.charAt(0)}
                          </div>
                          <span className="text-[10px] font-black text-cocoa-gold uppercase tracking-[0.1em]">{log.loggedBy}</span>
                          <span className="w-1 h-1 rounded-full bg-stone-200"></span>
                          <span className="text-[10px] font-bold text-stone-300 uppercase tracking-widest">{log.date}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-3xl text-stone-800 tracking-tighter">
                        {log.quantity}<span className="text-[10px] font-bold text-stone-400 ml-1 uppercase">{log.unit}</span>
                      </p>
                    </div>
                  </div>
                  <div className="bg-cocoa-cream-dark/30 p-4 rounded-2xl border border-stone-100">
                    <p className="text-[11px] font-medium text-stone-500 italic leading-relaxed">
                      "{log.reason}"
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-32 bg-stone-50 rounded-[4rem] border-4 border-dashed border-stone-200">
                <svg className="w-16 h-16 mx-auto text-stone-200 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="font-serif italic text-stone-400 text-lg">No wastage logs identified today.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default WastageView;
