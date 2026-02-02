
import React, { useState, useMemo } from 'react';
import { Task, TaskLog } from '../types';

interface ChecklistViewProps {
  tasks: Task[];
  completedIds: string[];
  onToggle: (id: string) => void;
  logs?: TaskLog[]; // Optional: pass logs to show who completed what
}

const ChecklistView: React.FC<ChecklistViewProps> = ({ tasks, completedIds, onToggle, logs = [] }) => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Open' | 'Mid' | 'Close'>('All');

  const filteredTasks = tasks.filter(t => activeFilter === 'All' || t.period === activeFilter);
  const sections: ('Open' | 'Mid' | 'Close')[] = ['Open', 'Mid', 'Close'];

  // Map task IDs to logs for the current day to find completion metadata
  const completionData = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const data: Record<string, TaskLog> = {};
    logs.forEach(log => {
      if (log.date === today) {
        data[log.taskId] = log;
      }
    });
    return data;
  }, [logs]);

  return (
    <div className="max-w-4xl mx-auto space-y-6 md:space-y-10 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-2">
        <div className="space-y-1">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-cocoa-green">Checklist</h2>
            <p className="text-stone-500 font-medium text-sm italic">Maintaining the Gold Standard.</p>
        </div>
        <div className="flex items-center gap-3 bg-cocoa-green p-3 md:p-4 rounded-2xl md:rounded-4xl shadow-xl">
            <div className="flex flex-col items-end">
                <span className="text-[7px] font-black text-cocoa-gold/60 uppercase tracking-widest">Compliance</span>
                <span className="text-xl md:text-2xl font-black text-white leading-none">{completedIds.length}/{tasks.length}</span>
            </div>
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-cocoa-gold flex items-center justify-center text-cocoa-green font-black text-base md:text-xl">
                {Math.round((completedIds.length / (tasks.length || 1)) * 100)}%
            </div>
        </div>
      </div>

      <div className="bg-white p-1.5 rounded-2xl md:rounded-[2.5rem] shadow-lg border border-stone-100 flex gap-1.5 overflow-x-auto scrollbar-hide">
        {['All', ...sections].map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter as any)}
            className={`flex-1 min-w-[70px] md:min-w-[100px] py-3 md:py-4 rounded-xl md:rounded-3xl font-black text-[8px] md:text-[10px] uppercase tracking-widest transition-all duration-300 ${
              activeFilter === filter 
                ? 'bg-cocoa-gold text-cocoa-green shadow-md scale-[1.02]' 
                : 'text-stone-400 hover:text-cocoa-green'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="space-y-8 md:space-y-12">
        {sections.filter(s => activeFilter === 'All' || s === activeFilter).map(section => {
          const sectionTasks = filteredTasks.filter(t => t.period === section);
          if (sectionTasks.length === 0) return null;

          return (
            <div key={section} className="space-y-4 md:space-y-6">
              <div className="flex items-center gap-4 px-4">
                  <h3 className="text-xl md:text-2xl font-serif font-bold text-cocoa-green italic">{section} Shift</h3>
                  <div className="h-[1px] bg-cocoa-gold/20 flex-1"></div>
              </div>
              
              <div className="grid grid-cols-1 gap-3 md:gap-4">
                {sectionTasks.map(task => {
                  const isDone = completedIds.includes(task.id);
                  const log = completionData[task.id];
                  return (
                    <div 
                      key={task.id}
                      onClick={() => onToggle(task.id)}
                      className={`group p-5 md:p-8 rounded-2xl md:rounded-[2.5rem] border-2 transition-all duration-500 cursor-pointer flex items-center gap-4 md:gap-8 ${
                        isDone 
                          ? 'bg-cocoa-cream-dark/30 border-transparent' 
                          : 'bg-white border-white shadow-lg hover:border-cocoa-gold'
                      }`}
                    >
                      <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-3xl flex items-center justify-center transition-all duration-500 ${
                        isDone ? 'bg-cocoa-gold text-cocoa-green' : 'bg-stone-50 text-stone-300'
                      }`}>
                        {isDone ? (
                          <svg className="w-5 h-5 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <div className="w-2 h-2 bg-stone-200 rounded-full group-hover:bg-cocoa-gold"></div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`font-bold text-lg md:text-xl tracking-tight leading-tight ${isDone ? 'line-through text-stone-400' : 'text-cocoa-green'}`}>
                          {task.name}
                        </p>
                        <p className={`text-xs font-medium mt-0.5 ${isDone ? 'text-stone-300' : 'text-stone-500'}`}>
                          {task.detail}
                        </p>
                        {isDone && log && (
                          <div className="mt-2 flex items-center gap-2">
                             <div className="w-4 h-4 bg-cocoa-green/10 rounded-full flex items-center justify-center text-[8px] font-black text-cocoa-green uppercase">
                                {log.completedBy.charAt(0)}
                             </div>
                             <span className="text-[9px] font-black uppercase text-cocoa-gold tracking-widest">Completed by {log.completedBy}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChecklistView;
