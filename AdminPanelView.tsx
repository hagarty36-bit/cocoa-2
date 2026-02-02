
import React, { useState } from 'react';
import { Task, Recipe, WastageLog, ManagerReport, OperationalTargets } from '../types';

interface AdminPanelViewProps {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  recipes: Recipe[];
  setRecipes: (recipes: Recipe[]) => void;
  wastageLogs: WastageLog[];
  managerReports: ManagerReport[];
  adminSettings: {
    reportEmail: string;
    cloudApiEndpoint: string;
    syncKey: string;
  };
  updateAdminSettings: (settings: { reportEmail: string, cloudApiEndpoint: string, syncKey: string }) => void;
  targets: OperationalTargets;
  setTargets: (targets: OperationalTargets) => void;
  onRepairTeam: () => void;
  onPush: () => void;
  onPull: () => void;
  onInitialize: () => void;
  lastSync: string;
  onImport: (json: string) => void;
  onGetState: () => string;
  isSyncing?: boolean;
}

const AdminPanelView: React.FC<AdminPanelViewProps> = ({ 
  tasks, setTasks, recipes, setRecipes, wastageLogs, managerReports, adminSettings, updateAdminSettings, targets, setTargets, onRepairTeam, onPush, onPull, onInitialize, lastSync, onImport, onGetState, isSyncing = false
}) => {
  const [activeTab, setActiveTab] = useState<'tasks' | 'recipes' | 'targets' | 'dispatch' | 'exports'>('tasks');
  const [editingTask, setEditingTask] = useState<Partial<Task> | null>(null);
  const [importJson, setImportJson] = useState('');

  const saveTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask?.name) return;
    if (editingTask.id) {
      setTasks(tasks.map(t => t.id === editingTask.id ? (editingTask as Task) : t));
    } else {
      const newTask: Task = { ...(editingTask as Task), id: `TSK_${Math.random().toString(36).substr(2, 5).toUpperCase()}` };
      setTasks([...tasks, newTask]);
    }
    setEditingTask(null);
  };

  const relinkCloud = () => {
    if(confirm("This will clear the current Bin ID and allow you to link a new one. Your local data will NOT be deleted. Proceed?")) {
      updateAdminSettings({...adminSettings, syncKey: ''});
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-500 pb-20 px-2 md:px-0">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
        <div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-cocoa-green tracking-tight italic">Admin Hub</h2>
          <p className="text-stone-400 mt-2 font-medium tracking-wide italic">Multi-device coordination and cloud backup.</p>
        </div>
        <div className="flex bg-white p-2 rounded-[2rem] shadow-xl border border-stone-100 overflow-x-auto scrollbar-hide">
          {(['tasks', 'recipes', 'targets', 'dispatch', 'exports'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 md:px-8 py-3 rounded-2xl font-black text-[9px] md:text-[10px] uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab ? 'bg-cocoa-green text-cocoa-gold shadow-lg' : 'text-stone-400 hover:text-cocoa-green'}`}>{tab === 'dispatch' ? 'Cloud' : tab}</button>
          ))}
        </div>
      </header>

      {activeTab === 'dispatch' && (
        <section className="space-y-12 animate-in slide-in-from-bottom-4 duration-500">
           <div className="bg-white p-6 md:p-12 rounded-[3.5rem] shadow-2xl border border-stone-100 space-y-12">
              <header className="border-b border-stone-100 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                 <div className="max-w-xl">
                    <h3 className="text-3xl font-serif font-bold text-cocoa-green italic tracking-tight">Cloud Coordination</h3>
                    <p className="text-stone-400 font-medium italic mt-2">Link all café devices using your unique Bin ID. This ensures checklists and reports are shared instantly across the team.</p>
                 </div>
                 <div className="flex gap-4">
                    <div className="bg-stone-50 p-6 rounded-3xl border border-stone-100 text-right min-w-[150px]">
                        <p className="text-[8px] font-black uppercase text-stone-300 tracking-[0.2em] mb-1">Sync Key Status</p>
                        <p className={`text-sm font-bold ${adminSettings.syncKey ? 'text-green-500' : 'text-stone-300 italic'}`}>
                        {adminSettings.syncKey ? 'Linked' : 'Not Set'}
                        </p>
                    </div>
                    <div className="bg-stone-50 p-6 rounded-3xl border border-stone-100 text-right min-w-[150px]">
                        <p className="text-[8px] font-black uppercase text-stone-300 tracking-[0.2em] mb-1">Auth Level</p>
                        <p className="text-sm font-bold text-cocoa-gold">Master Key Active</p>
                    </div>
                 </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div className="space-y-8">
                    <div className="space-y-4">
                       <h4 className="text-[10px] font-black uppercase text-cocoa-gold tracking-widest px-4">Active Cloud ID (Bin ID)</h4>
                       <div className="flex gap-3">
                        <input 
                            type="text" 
                            value={adminSettings.syncKey} 
                            onChange={e => updateAdminSettings({ ...adminSettings, syncKey: e.target.value })} 
                            className="flex-1 p-6 bg-cocoa-cream-dark/50 rounded-3xl border-none font-bold text-cocoa-green shadow-inner" 
                            placeholder="e.g. 67bc123..." 
                        />
                        {adminSettings.syncKey && (
                            <button onClick={relinkCloud} className="p-6 bg-stone-100 text-stone-400 rounded-3xl hover:bg-red-50 transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                        )}
                       </div>
                       {!adminSettings.syncKey && (
                         <button onClick={onInitialize} disabled={isSyncing} className="w-full py-4 bg-cocoa-gold text-cocoa-green rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:scale-105 transition-all">Initialize New Cloud Vault</button>
                       )}
                    </div>
                    
                    <div className="bg-cocoa-green p-8 rounded-[3rem] text-cocoa-gold space-y-4">
                       <h5 className="font-serif font-bold italic text-lg text-white">System Synchronize</h5>
                       <div className="flex gap-4">
                          <button onClick={onPush} disabled={isSyncing || !adminSettings.syncKey} className="flex-1 py-4 bg-white/10 rounded-2xl font-black text-[9px] uppercase tracking-widest hover:bg-white/20 transition-all disabled:opacity-30">Push to Cloud</button>
                          <button onClick={onPull} disabled={isSyncing || !adminSettings.syncKey} className="flex-1 py-4 bg-cocoa-gold text-cocoa-green rounded-2xl font-black text-[9px] uppercase tracking-widest shadow-xl hover:scale-105 transition-all disabled:opacity-30">Pull from Cloud</button>
                       </div>
                       <p className="text-[8px] text-center opacity-40 uppercase tracking-widest">Last Activity: {lastSync}</p>
                    </div>
                 </div>

                 <div className="space-y-8">
                    <div className="p-8 bg-stone-50 rounded-[3rem] border border-stone-100 space-y-4">
                       <h4 className="text-xl font-serif font-bold text-cocoa-green italic">Data Exchange Portal</h4>
                       <p className="text-[10px] text-stone-400 leading-relaxed">Direct JSON manipulation for system migration or manual backup.</p>
                       <textarea value={importJson} onChange={e => setImportJson(e.target.value)} className="w-full p-4 bg-white border border-stone-100 rounded-2xl text-[8px] font-mono min-h-[100px]" placeholder="Paste system state JSON here..." />
                       <div className="flex gap-4">
                          <button onClick={() => { navigator.clipboard.writeText(onGetState()); alert("Current state copied to clipboard."); }} className="flex-1 py-3 bg-stone-100 text-stone-400 rounded-xl font-black text-[9px] uppercase tracking-widest">Copy State</button>
                          <button onClick={() => { if(confirm("This will overwrite your entire local database. Continue?")) onImport(importJson); }} className="flex-1 py-3 bg-cocoa-green text-cocoa-gold rounded-xl font-black text-[9px] uppercase tracking-widest">Import Data</button>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>
      )}

      {activeTab === 'targets' && (
        <section className="bg-white p-12 rounded-[4rem] shadow-2xl border border-stone-100">
          <header className="border-b border-stone-100 pb-8"><h3 className="text-3xl font-serif font-bold text-cocoa-green italic">Performance Benchmarks</h3></header>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
             {[
               { label: 'Revenue Goal ($)', key: 'dailyRevenue' },
               { label: 'Waste Limit (Units)', key: 'wasteLimit' },
               { label: 'Min Extraction (s)', key: 'shotTimeMin' },
               { label: 'Max Extraction (s)', key: 'shotTimeMax' }
             ].map(field => (
               <div key={field.key} className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 px-4">{field.label}</label>
                  <input type="number" value={(targets as any)[field.key]} onChange={e => setTargets({...targets, [field.key]: parseFloat(e.target.value) || 0})} className="w-full p-6 bg-cocoa-cream-dark/50 rounded-3xl border-none font-black text-2xl text-cocoa-green shadow-inner" />
               </div>
             ))}
          </div>
        </section>
      )}

      {activeTab === 'tasks' && (
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-stone-100">
           <div className="p-10 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
             <h3 className="text-2xl font-serif font-bold text-cocoa-green">Standard Ops</h3>
             <button onClick={() => setEditingTask({ frequency: 'Daily', period: 'Open', name: '', detail: '' })} className="bg-cocoa-gold text-cocoa-green px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg">New Task</button>
           </div>
           <div className="p-10 space-y-4">
              {tasks.map(t => (
                <div key={t.id} className="flex justify-between items-center p-6 bg-stone-50 rounded-3xl group hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-cocoa-gold/10">
                   <div className="flex-1">
                     <p className="font-bold text-cocoa-green text-lg">{t.name}</p>
                     <p className="text-xs text-stone-400 font-medium italic">{t.detail}</p>
                   </div>
                   <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setEditingTask(t)} className="text-cocoa-gold font-black text-[10px] uppercase tracking-widest">Edit</button>
                      <button onClick={() => setTasks(tasks.filter(x => x.id !== t.id))} className="text-red-400 font-black text-[10px] uppercase tracking-widest">Archive</button>
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}

      {editingTask && (
        <div className="fixed inset-0 bg-cocoa-green/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <form onSubmit={saveTask} className="bg-white w-full max-w-2xl rounded-[3.5rem] p-12 shadow-2xl space-y-10">
            <h3 className="text-4xl font-serif font-bold text-cocoa-green text-center italic">{editingTask.id ? 'Refine' : 'Assign'} Task</h3>
            <div className="space-y-6">
                <input type="text" placeholder="Task Name" value={editingTask.name || ''} onChange={e => setEditingTask({...editingTask, name: e.target.value})} className="w-full p-6 bg-stone-50 rounded-3xl border-none font-bold text-cocoa-green shadow-inner" required />
                <textarea placeholder="Step by step execution guide..." value={editingTask.detail || ''} onChange={e => setEditingTask({...editingTask, detail: e.target.value})} className="w-full p-6 bg-stone-50 rounded-3xl border-none min-h-[120px] font-medium text-stone-600 shadow-inner" required />
                <div className="grid grid-cols-2 gap-6">
                   <select value={editingTask.period || 'Open'} onChange={e => setEditingTask({...editingTask, period: e.target.value as any})} className="w-full p-6 bg-stone-50 rounded-3xl border-none font-bold text-cocoa-green shadow-inner">
                      <option value="Open">Open</option><option value="Mid">Mid</option><option value="Close">Close</option>
                   </select>
                   <select value={editingTask.frequency || 'Daily'} onChange={e => setEditingTask({...editingTask, frequency: e.target.value as any})} className="w-full p-6 bg-stone-50 rounded-3xl border-none font-bold text-cocoa-green shadow-inner">
                      <option value="Daily">Daily</option><option value="Weekly">Weekly</option>
                   </select>
                </div>
            </div>
            <div className="flex gap-6">
              <button type="button" onClick={() => setEditingTask(null)} className="flex-1 py-6 font-black text-[10px] uppercase tracking-widest text-stone-400">Discard</button>
              <button type="submit" className="flex-[2] py-6 bg-cocoa-green text-cocoa-gold rounded-[2.5rem] font-black text-[10px] uppercase tracking-widest shadow-2xl">Authorize Mandate</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminPanelView;
