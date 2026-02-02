
import React from 'react';
import { User } from '../types';
import BrandLogo from './BrandLogo';

interface NavbarProps {
  onMenuClick: () => void;
  user: User;
  onSwitchUser: () => void;
  onNavigate?: (view: string) => void;
  isCloudConnected?: boolean;
  isSyncing?: boolean;
  lastSync?: string;
  onSync?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onMenuClick, 
  user, 
  onSwitchUser, 
  onNavigate, 
  isCloudConnected, 
  isSyncing, 
  lastSync,
  onSync 
}) => {
  return (
    <nav className="bg-cocoa-green text-white p-4 flex justify-between items-center shadow-2xl border-b border-cocoa-gold/10 sticky top-0 z-50 backdrop-blur-md bg-opacity-98">
      <div className="flex items-center gap-3 sm:gap-6">
        <button 
          onClick={onMenuClick} 
          className="p-3 hover:bg-white/10 text-cocoa-gold rounded-2xl transition-all active:scale-90 group"
          aria-label="Toggle Menu"
        >
          <svg className="w-7 h-7 transition-transform group-hover:rotate-180 duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        
        <button 
          onClick={() => onNavigate?.('home')}
          className="hidden sm:block hover:opacity-80 transition-opacity active:scale-95"
        >
           <BrandLogo variant="gold" className="scale-75 origin-left -ml-4" />
        </button>

        {isCloudConnected && (
          <div className="flex items-center gap-3 sm:gap-5 px-4 sm:px-6 py-2 rounded-full bg-white/5 border border-white/10 group shadow-inner">
            <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${isSyncing ? 'bg-cocoa-gold animate-pulse' : 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)]'}`}></div>
            
            <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-stone-400 leading-none">
                {isSyncing ? 'Updating...' : 'Synced'}
              </span>
              <span className="text-[7px] font-bold text-cocoa-gold/60 tracking-tight mt-0.5">
                {isSyncing ? 'Talking to Cloud' : `Last: ${lastSync || 'Never'}`}
              </span>
            </div>

            <button 
              onClick={(e) => { e.stopPropagation(); onSync?.(); }}
              disabled={isSyncing}
              className={`p-2 rounded-xl transition-all ${isSyncing ? 'cursor-not-allowed opacity-30' : 'bg-cocoa-gold text-cocoa-green hover:scale-110 hover:shadow-lg active:rotate-180'}`}
              title="Manual Sync"
            >
              <svg 
                className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 4v5h5M20 20v-5h-5M2.34 15.11A9 9 0 0117.41 7.75M21.66 8.89a9 9 0 01-15.07 7.36" />
              </svg>
            </button>
          </div>
        )}
      </div>
      
      <div className="flex items-center gap-3 sm:gap-6">
        <div className="text-right hidden md:block pr-6 border-r border-white/10">
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-cocoa-gold mb-1">{user.role}</p>
          <p className="text-sm font-bold tracking-tight text-white/95">{user.name}</p>
        </div>
        
        <button 
          onClick={onSwitchUser}
          className="group relative flex items-center gap-4"
          aria-label="User Profile"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/5 p-[1px] transition-all group-hover:bg-cocoa-gold active:scale-95 shadow-xl overflow-hidden">
            <div className="w-full h-full rounded-2xl bg-cocoa-green flex items-center justify-center border border-white/10">
              <span className="text-cocoa-gold font-black group-hover:text-cocoa-green">{user.name.charAt(0)}</span>
            </div>
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
