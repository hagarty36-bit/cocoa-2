
import React, { useState } from 'react';
import { DialInLog, OperationalTargets } from '../types';

interface DialInViewProps {
  onSubmit: (log: Omit<DialInLog, 'id' | 'timestamp' | 'staffName'>) => void;
  targets: OperationalTargets;
}

const DialInView: React.FC<DialInViewProps> = ({ onSubmit, targets }) => {
  const [formData, setFormData] = useState({
    coffeeType: 'House' as 'House' | 'Decaf',
    dose: 18.5,
    time: 28,
    outcome: 'Good' as 'Good' | 'Adjusting' | 'Improved',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const adjustValue = (field: 'dose' | 'time', delta: number) => {
    setFormData(prev => ({ ...prev, [field]: parseFloat((prev[field] + delta).toFixed(1)) }));
  };

  const isTimeInTarget = formData.time >= targets.shotTimeMin && formData.time <= targets.shotTimeMax;

  return (
    <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-8 duration-700">
      <header className="mb-10 text-center space-y-2">
        <h2 className="text-5xl font-serif font-bold text-cocoa-green">Espresso Dial-In</h2>
        <p className="text-stone-500 font-medium italic">Target Window: {targets.shotTimeMin}s - {targets.shotTimeMax}s</p>
      </header>
      
      <form onSubmit={handleSubmit} className="space-y-12 bg-white p-12 rounded-[4rem] shadow-2xl border border-cocoa-cream-dark relative">
        <div className="space-y-4">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 px-4 text-center block w-full">Current Batch</label>
          <div className="flex gap-4">
            {['House', 'Decaf'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData({ ...formData, coffeeType: type as any })}
                className={`flex-1 py-6 rounded-3xl font-black text-xs uppercase tracking-[0.2em] transition-all duration-300 border-2 ${
                  formData.coffeeType === type 
                    ? 'bg-cocoa-green text-cocoa-gold border-transparent shadow-[0_10px_30px_rgba(27,48,34,0.3)]' 
                    : 'bg-cocoa-cream-dark/50 text-stone-400 border-transparent hover:bg-cocoa-cream-dark'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(['dose', 'time'] as const).map((field) => (
            <div key={field} className={`space-y-4 p-8 rounded-[2.5rem] border border-stone-100 flex flex-col items-center transition-colors ${
              field === 'time' ? (isTimeInTarget ? 'bg-green-50' : 'bg-red-50') : 'bg-cocoa-cream-dark/30'
            }`}>
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">
                {field} {field === 'time' ? '(s)' : '(g)'}
              </label>
              <div className="flex items-center justify-center gap-4 w-full">
                <button type="button" onClick={() => adjustValue(field, -0.5)} className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center text-cocoa-green">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M20 12H4" /></svg>
                </button>
                <div className="text-4xl font-black text-cocoa-green min-w-[60px] text-center tracking-tighter">{formData[field]}</div>
                <button type="button" onClick={() => adjustValue(field, 0.5)} className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center text-cocoa-green">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 px-4 text-center block w-full">Sensory Outcome</label>
          <div className="flex flex-wrap gap-3">
            {['Good', 'Adjusting', 'Improved'].map((outcome) => (
              <button
                key={outcome}
                type="button"
                onClick={() => setFormData({ ...formData, outcome: outcome as any })}
                className={`flex-1 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all duration-300 border-2 ${
                  formData.outcome === outcome 
                    ? 'bg-cocoa-gold text-cocoa-green border-cocoa-gold shadow-lg' 
                    : 'bg-white text-stone-300 border-stone-100 hover:border-cocoa-gold/20'
                }`}
              >
                {outcome}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 px-4">Tasting Notes</label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full p-8 rounded-[2.5rem] bg-cocoa-cream-dark/50 border-none focus:ring-4 focus:ring-cocoa-gold/20 min-h-[140px] font-medium text-stone-700 italic"
            placeholder="Bright acidity..."
          />
        </div>

        <button type="submit" className="w-full bg-cocoa-green text-cocoa-gold py-6 rounded-4xl font-black text-xs uppercase tracking-[0.4em] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all">
          Commit Sensory Log
        </button>
      </form>
    </div>
  );
};

export default DialInView;
