
import React from 'react';
import BrandLogo from './BrandLogo';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: string) => void;
  currentView: string;
  userRole: 'Admin' | 'Staff';
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onNavigate, currentView, userRole }) => {
  const menuItems = [
    { id: 'home', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'checklist', label: 'Operations', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
    { id: 'dialin', label: 'Coffee Log', icon: 'M17 10h1a4 4 0 010 8h-1M17 10v8M17 10c0-2-3-4-3-4H5s-3 2-3 4v8c0 3 3 4 4 4h8c1 0 3-1 3-4' }, // Cup Icon
    { id: 'wastage', label: 'Loss Tracker', icon: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' },
  ];

  if (userRole === 'Admin') {
    menuItems.push(
      { id: 'manager', label: 'Executive', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
      { id: 'invoicing', label: 'Invoices', icon: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z' },
      { id: 'team', label: 'Team', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
      { id: 'admin_panel', label: 'Admin Hub', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 00-2.572-1.065z' }
    );
  }

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-cocoa-green/70 backdrop-blur-sm z-40 transition-opacity duration-500" 
          onClick={onClose}
        />
      )}
      <aside 
        className={`fixed top-0 left-0 h-full w-80 bg-cocoa-green border-r border-cocoa-gold/20 z-50 transform transition-transform duration-700 cubic-bezier(0.16, 1, 0.3, 1) shadow-[10px_0_40px_-10px_rgba(0,0,0,0.5)] ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <button 
          onClick={() => { onNavigate('home'); onClose(); }}
          className="p-10 w-full flex flex-col items-center text-center hover:opacity-80 transition-opacity active:scale-95"
        >
           <BrandLogo variant="gold" className="scale-90" />
        </button>

        <nav className="px-6 py-4 space-y-3 overflow-y-auto max-h-[calc(100vh-250px)] scrollbar-hide">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-5 p-5 rounded-[2rem] transition-all duration-300 group ${
                currentView === item.id 
                  ? 'bg-cocoa-gold text-cocoa-green shadow-[0_15px_30px_-5px_rgba(228,213,178,0.4)] font-black scale-[1.03]' 
                  : 'text-stone-300 hover:text-cocoa-gold hover:bg-white/5'
              }`}
            >
              <div className={`p-2.5 rounded-2xl transition-colors ${currentView === item.id ? 'bg-cocoa-green/10' : 'bg-white/5 group-hover:bg-cocoa-gold/10'}`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
              </div>
              <span className="text-base uppercase tracking-[0.2em] font-bold">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-10 left-8 right-8">
            <div className="p-6 rounded-[2.5rem] bg-white/5 border border-white/10 text-center space-y-2">
                <p className="text-[9px] uppercase font-black text-stone-500 tracking-[0.3em]">Operational Core</p>
                <p className="text-xs text-cocoa-gold font-bold italic tracking-wide">"Excellence in Every Extract"</p>
            </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
