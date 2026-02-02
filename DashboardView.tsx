
import React, { useMemo } from 'react';
import { Task, DialInLog, OperationalTargets, ManagerReport } from '../types';
import BrandLogo from '../components/BrandLogo';
import { COFFEE_QUOTES } from '../constants';

interface DashboardViewProps {
  tasks: Task[];
  completedIds: string[];
  onNavigate: (view: string) => void;
  recentDialIn?: DialInLog;
  targets: OperationalTargets;
  reports: ManagerReport[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ tasks, completedIds, onNavigate, recentDialIn, targets, reports }) => {
  const incompleteTasks = tasks.filter(t => !completedIds.includes(t.id));
  const completionPercentage = tasks.length > 0 ? Math.round((completedIds.length / tasks.length) * 100) : 0;
  
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const todayStr = now.toISOString().split('T')[0];

  const dayOfYear = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
  const dailyQuote = COFFEE_QUOTES[dayOfYear % COFFEE_QUOTES.length];

  // Logic for Dynamic Reminders
  const alerts = useMemo(() => {
    const list = [];
    
    // Dial-In Check: Should be done by 8:30 AM
    const dialInToday = recentDialIn && recentDialIn.timestamp.split('T')[0] === todayStr;
    if (!dialInToday && (currentHour > 8 || (currentHour === 8 && currentMinute >= 30))) {
      list.push({
        id: 'dialin_overdue',
        type: 'urgent',
        title: 'Calibration Overdue',
        message: 'House blend has not been dialed in for today’s service.',
        actionView: 'dialin',
        actionLabel: 'Log Shot'
      });
    }

    // Task Completion Check: If after 14:00 and less than 50% done
    if (currentHour >= 14 && completionPercentage < 50) {
      list.push({
        id: 'task_lag',
        type: 'warning',
        title: 'Operational Lag',
        message: `It is past 14:00 and only ${completionPercentage}% of tasks are complete.`,
        actionView: 'checklist',
        actionLabel: 'View Checklist'
      });
    }

    // Manager Report Check: If after 16:00 and no report logged
    const reportToday = reports.some(r => r.date === todayStr);
    if (!reportToday && currentHour >= 16) {
      list.push({
        id: 'report_missing',
        type: 'prep',
        title: 'End of Day Prep',
        message: 'Shift closure is approaching. Please prepare the Executive Report.',
        actionView: 'manager',
        actionLabel: 'Draft Report'
      });
    }

    return list;
  }, [recentDialIn, todayStr, currentHour, currentMinute, completionPercentage, reports]);

  const quickActions = [
    { id: 'checklist', label: 'Tasks', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
    { id: 'dialin', label: 'Dial-In', icon: 'M17 11v1a1 1 0 01-1 1H4a1 1 0 01-1-1v-1a1 1 0 011-1h12a1 1 0 011 1zM3 13v2a4 4 0 004 4h6a4 4 0 004-4v-2H3z' },
    { id: 'wastage', label: 'Waste', icon: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' },
  ];

  return (
    <div className="space-y-8 md:space-y-16 animate-in fade-in slide-in-from-bottom-10 duration-1000 px-2 md:px-6 py-4 md:py-6">
      <div className="relative overflow-hidden rounded-3xl md:rounded-[5rem] bg-cocoa-green p-8 md:p-16 text-white shadow-2xl flex flex-col items-center text-center border border-cocoa-gold/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)]"></div>
        
        <div className="relative z-10 w-full max-w-2xl">
           <BrandLogo variant="gold" className="mb-6 md:mb-10 transform scale-100 md:scale-[1.6] origin-center" />
           <div className="h-px bg-cocoa-gold/20 w-16 md:w-32 mx-auto my-4 md:my-8"></div>
           <div className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-cocoa-gold/60">Daily Ritual</p>
              <p className="text-xl md:text-3xl font-serif font-medium text-white italic max-w-lg mx-auto tracking-wide leading-relaxed">
                "{dailyQuote}"
              </p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
        
        {/* Dynamic Alerts Column - Highest Priority */}
        {alerts.length > 0 && (
          <div className="lg:col-span-12 space-y-4 animate-in slide-in-from-top-6 duration-700">
            {alerts.map(alert => (
              <div key={alert.id} className="bg-cocoa-gold p-6 md:p-8 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border-4 border-white">
                <div className="flex items-center gap-6">
                   <div className="w-16 h-16 rounded-[1.8rem] bg-cocoa-green flex items-center justify-center text-cocoa-gold animate-pulse">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                   </div>
                   <div className="text-center md:text-left">
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-cocoa-green/60">System Notification</p>
                      <h4 className="text-2xl font-serif font-bold text-cocoa-green leading-tight">{alert.title}</h4>
                      <p className="text-cocoa-green/80 font-medium italic mt-1">{alert.message}</p>
                   </div>
                </div>
                <button 
                  onClick={() => onNavigate(alert.actionView)}
                  className="px-10 py-4 bg-cocoa-green text-cocoa-gold rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:scale-105 transition-all active:scale-95 whitespace-nowrap"
                >
                  {alert.actionLabel}
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="lg:col-span-12 grid grid-cols-3 gap-4 md:gap-6">
          {quickActions.map(action => (
            <button
              key={action.id}
              onClick={() => onNavigate(action.id)}
              className="group relative p-6 md:p-8 bg-white rounded-3xl md:rounded-[3.5rem] shadow-xl border border-stone-100 flex flex-col items-center gap-2 md:gap-4 transition-all duration-500 hover:shadow-cocoa-gold/20 hover:-translate-y-2 active:scale-95"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-cocoa-green/5 rounded-2xl md:rounded-[2rem] flex items-center justify-center text-cocoa-green group-hover:bg-cocoa-green group-hover:text-cocoa-gold transition-all duration-500">
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {action.id === 'dialin' ? (
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 10h1a4 4 0 010 8h-1M17 10v8M17 10c0-2-3-4-3-4H5s-3 2-3 4v8c0 3 3 4 4 4h8c1 0 3-1 3-4" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={action.icon} />
                  )}
                </svg>
              </div>
              <span className="font-black text-[8px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-stone-400 group-hover:text-cocoa-green transition-colors">{action.label}</span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8 bg-white p-8 md:p-12 rounded-3xl md:rounded-[4.5rem] shadow-2xl border border-stone-100 space-y-8 md:space-y-12 h-full">
           <header className="flex justify-between items-end">
              <div>
                 <h3 className="text-2xl md:text-4xl font-serif font-bold text-cocoa-green leading-tight">Ops Hub</h3>
                 <p className="text-stone-400 font-medium text-sm md:text-lg mt-1 italic">Today's standard alignment.</p>
              </div>
              <div className="text-right">
                  <span className="block text-[8px] md:text-[10px] font-black uppercase tracking-[0.1em] md:tracking-[0.2em] text-stone-300 mb-0.5 md:mb-1">Progress</span>
                  <span className="text-3xl md:text-5xl font-black text-cocoa-green tracking-tighter leading-none">{completionPercentage}%</span>
              </div>
           </header>

           <div className="space-y-6 md:space-y-10">
              <div className="w-full bg-stone-100 rounded-full h-3 md:h-4 overflow-hidden relative shadow-inner">
                 <div 
                   className="bg-cocoa-gold h-full rounded-full transition-all duration-[1.5s] ease-out"
                   style={{ width: `${completionPercentage}%` }}
                 />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                 {incompleteTasks.slice(0, 4).map(task => (
                    <div 
                      key={task.id} 
                      className="p-4 md:p-6 bg-cocoa-cream-dark/50 rounded-2xl md:rounded-[2.5rem] border border-stone-100 flex items-center gap-4 md:gap-5 hover:bg-cocoa-gold/5 transition-colors cursor-pointer group"
                      onClick={() => onNavigate('checklist')}
                    >
                       <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-white shadow-md flex items-center justify-center text-cocoa-gold group-hover:scale-110 transition-transform">
                          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                       </div>
                       <div>
                          <p className="font-black text-[10px] md:text-xs text-cocoa-green tracking-tight">{task.name}</p>
                          <p className="text-[8px] md:text-[9px] font-bold uppercase text-stone-400 tracking-widest">{task.period} Shift</p>
                       </div>
                    </div>
                 ))}
                 {incompleteTasks.length === 0 && (
                    <div className="col-span-full py-6 md:py-10 text-center space-y-2">
                        <div className="text-2xl md:text-4xl">✨</div>
                        <p className="font-serif italic text-stone-400 text-base md:text-lg leading-relaxed">"The café is flowing in perfect harmony."</p>
                    </div>
                 )}
              </div>
           </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6 md:gap-8">
           <div className="bg-cocoa-green text-cocoa-gold p-8 md:p-12 rounded-3xl md:rounded-[4.5rem] shadow-2xl relative overflow-hidden flex-1 group">
              <div className="relative z-10 space-y-6 md:space-y-8">
                 <div className="flex items-center justify-between">
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-white leading-tight">Dial In</h3>
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-cocoa-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 10h1a4 4 0 010 8h-1M17 10v8M17 10c0-2-3-4-3-4H5s-3 2-3 4v8c0 3 3 4 4 4h8c1 0 3-1 3-4" />
                        </svg>
                    </div>
                 </div>
                 
                 {recentDialIn && recentDialIn.timestamp.split('T')[0] === todayStr ? (
                    <div className="space-y-6 md:space-y-10">
                       <div className="flex justify-between items-start border-b border-white/10 pb-4 md:pb-6">
                          <div className="space-y-1">
                             <span className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.1em] md:tracking-[0.2em] opacity-40">Shot Flow</span>
                             <p className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-none">
                                {recentDialIn.time}
                                <span className="text-base md:text-xl font-bold opacity-30 ml-1 italic">s</span>
                             </p>
                          </div>
                          <div className={`px-3 md:px-4 py-1.5 md:py-2 rounded-xl md:rounded-2xl text-[8px] md:text-[9px] font-black uppercase tracking-widest ${
                            recentDialIn.time >= targets.shotTimeMin && recentDialIn.time <= targets.shotTimeMax
                              ? 'bg-cocoa-gold text-cocoa-green shadow-lg' 
                              : 'bg-red-500/20 text-red-400 border border-red-500/30'
                          }`}>
                             {recentDialIn.time >= targets.shotTimeMin && recentDialIn.time <= targets.shotTimeMax ? 'OK' : 'FAIL'}
                          </div>
                       </div>
                       
                       <div className="grid grid-cols-1 gap-4 md:gap-6">
                          <div className="bg-white/5 p-4 md:p-5 rounded-2xl md:rounded-3xl border border-white/10 text-center">
                             <span className="block text-[7px] md:text-[8px] font-black uppercase opacity-40 mb-1">Dose</span>
                             <span className="text-xl md:text-2xl font-black text-white">{recentDialIn.dose}g</span>
                          </div>
                       </div>
                    </div>
                 ) : (
                    <div className="py-8 md:py-12 flex flex-col items-center justify-center text-center gap-4 md:gap-6">
                       <svg className="w-12 h-12 md:w-16 md:h-16 opacity-10 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 10h1a4 4 0 010 8h-1M17 10v8M17 10c0-2-3-4-3-4H5s-3 2-3 4v8c0 3 3 4 4 4h8c1 0 3-1 3-4" />
                       </svg>
                       <p className="text-xs md:text-sm font-serif italic text-white/40 max-w-[140px]">Calibration required for today's service.</p>
                       <button onClick={() => onNavigate('dialin')} className="px-6 md:px-10 py-3 md:py-4 bg-cocoa-gold text-cocoa-green rounded-2xl md:rounded-3xl font-black text-[9px] md:text-[10px] uppercase tracking-widest shadow-xl hover:bg-white transition-all active:scale-95">Log Shot</button>
                    </div>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
