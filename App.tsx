
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Task, TaskLog, DialInLog, WastageLog, ManagerReport, User, Recipe, OperationalTargets } from './types';
import { INITIAL_TASKS, INITIAL_RECIPES, INITIAL_USERS } from './constants';
import DashboardView from './views/DashboardView';
import ChecklistView from './views/ChecklistView';
import DialInView from './views/DialInView';
import RecipeView from './views/RecipeView';
import WastageView from './views/WastageView';
import ManagerView from './views/ManagerView';
import InvoicingView from './views/InvoicingView';
import UserManagementView from './views/UserManagementView';
import AdminPanelView from './views/AdminPanelView';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import BrandLogo from './components/BrandLogo';

// Current Storage Version
const STORAGE_PREFIX = 'cocoa_v5_';
// Final Valid JSONBin.io Master Key provided by user
const JSONBIN_KEY = '$2a$10$9cCA58bsaVvzxVbmVChF/ew4MZ2/6XALf0bMNpvThtiaJdojJvq/W';
const JSONBIN_ENDPOINT = 'https://api.jsonbin.io/v3/b';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loginPin, setLoginPin] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const [currentView, setCurrentView] = useState<string>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [lastSync, setLastSync] = useState<string>(localStorage.getItem(`${STORAGE_PREFIX}last_sync`) || 'Never');
  
  // Track if we are currently updating from the cloud to avoid redundant pushes
  const isInternalUpdate = useRef(false);
  const lastInteractionTime = useRef(Date.now());

  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}users`);
      if (!saved) return INITIAL_USERS;
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return INITIAL_USERS;
      const merged = [...parsed];
      INITIAL_USERS.forEach(initial => {
        if (!merged.find(u => u.id === initial.id)) merged.push(initial);
      });
      return merged;
    } catch (e) { return INITIAL_USERS; }
  });

  const [targets, setTargets] = useState<OperationalTargets>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}targets`);
      return saved ? JSON.parse(saved) : { dailyRevenue: 2500, shotTimeMin: 26, shotTimeMax: 30, wasteLimit: 10 };
    } catch (e) { return { dailyRevenue: 2500, shotTimeMin: 26, shotTimeMax: 30, wasteLimit: 10 }; }
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}tasks`);
      if (!saved) return INITIAL_TASKS;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_TASKS;
    } catch (e) { return INITIAL_TASKS; }
  });
  
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}recipes`);
      if (!saved) return INITIAL_RECIPES;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_RECIPES;
    } catch (e) { return INITIAL_RECIPES; }
  });
  
  const [adminSettings, setAdminSettings] = useState(() => {
    try {
      return {
        reportEmail: localStorage.getItem(`${STORAGE_PREFIX}report_email`) || '',
        cloudApiEndpoint: JSONBIN_ENDPOINT,
        syncKey: localStorage.getItem(`${STORAGE_PREFIX}sync_key`) || '' 
      };
    } catch (e) { return { reportEmail: '', cloudApiEndpoint: JSONBIN_ENDPOINT, syncKey: '' }; }
  });

  const updateAdminSettings = (settings: { reportEmail: string, cloudApiEndpoint: string, syncKey: string }) => {
    setAdminSettings(settings);
    localStorage.setItem(`${STORAGE_PREFIX}report_email`, settings.reportEmail);
    localStorage.setItem(`${STORAGE_PREFIX}sync_key`, settings.syncKey);
  };

  const [taskLogs, setTaskLogs] = useState<TaskLog[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}taskLogs`);
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });
  
  const [dialInLogs, setDialInLogs] = useState<DialInLog[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}dialInLogs`);
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  const [wastageLogs, setWastageLogs] = useState<WastageLog[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}wastageLogs`);
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  const [managerReports, setManagerReports] = useState<ManagerReport[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}managerReports`);
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  // Local Storage Persistence
  useEffect(() => localStorage.setItem(`${STORAGE_PREFIX}taskLogs`, JSON.stringify(taskLogs)), [taskLogs]);
  useEffect(() => localStorage.setItem(`${STORAGE_PREFIX}dialInLogs`, JSON.stringify(dialInLogs)), [dialInLogs]);
  useEffect(() => localStorage.setItem(`${STORAGE_PREFIX}wastageLogs`, JSON.stringify(wastageLogs)), [wastageLogs]);
  useEffect(() => localStorage.setItem(`${STORAGE_PREFIX}managerReports`, JSON.stringify(managerReports)), [managerReports]);
  useEffect(() => localStorage.setItem(`${STORAGE_PREFIX}users`, JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem(`${STORAGE_PREFIX}tasks`, JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem(`${STORAGE_PREFIX}recipes`, JSON.stringify(recipes)), [recipes]);
  useEffect(() => localStorage.setItem(`${STORAGE_PREFIX}targets`, JSON.stringify(targets)), [targets]);

  const todayStr = new Date().toISOString().split('T')[0];
  const todayTasks = useMemo(() => {
    const dayName = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());
    return tasks.filter(t => {
      if (t.frequency === 'Daily') return true;
      if (!t.dayOfWeek) return false;
      return t.dayOfWeek.split('/').map(d => d.trim()).includes(dayName);
    });
  }, [tasks]);

  const completedTodayIds = useMemo(() => {
    return taskLogs.filter(log => log.date === todayStr).map(log => log.taskId);
  }, [taskLogs, todayStr]);

  // Merge Helper: Combines local and remote arrays by ID, prioritizing remote for same IDs
  const mergeById = <T extends { id: string }>(local: T[], remote: T[]): T[] => {
    const map = new Map<string, T>();
    local.forEach(item => map.set(item.id, item));
    remote.forEach(item => map.set(item.id, item));
    return Array.from(map.values());
  };

  const pullFromCloud = async (silent = false) => {
    if (!adminSettings.syncKey || isSyncing) return;
    
    // Safety: If user interacted in last 10 seconds, delay background poll
    if (silent && (Date.now() - lastInteractionTime.current < 10000)) return;

    if (!silent) setIsSyncing(true);
    
    try {
      const res = await fetch(`${JSONBIN_ENDPOINT}/${adminSettings.syncKey}/latest`, {
        headers: { 'X-Master-Key': JSONBIN_KEY.trim() }
      });
      const result = await res.json();
      if (res.ok) {
        const remoteData = result.record?.data;
        if (remoteData) {
          isInternalUpdate.current = true;
          
          // INTELLIGENT MERGE - Don't just overwrite, combine histories
          if (remoteData.users) setUsers(prev => mergeById(prev, remoteData.users));
          if (remoteData.tasks) setTasks(prev => mergeById(prev, remoteData.tasks));
          if (remoteData.recipes) setRecipes(prev => mergeById(prev, remoteData.recipes));
          if (remoteData.targets) setTargets(remoteData.targets);
          
          if (remoteData.taskLogs) setTaskLogs(prev => mergeById(prev, remoteData.taskLogs));
          if (remoteData.dialInLogs) setDialInLogs(prev => mergeById(prev, remoteData.dialInLogs));
          if (remoteData.wastageLogs) setWastageLogs(prev => mergeById(prev, remoteData.wastageLogs));
          if (remoteData.managerReports) setManagerReports(prev => mergeById(prev, remoteData.managerReports));
          
          const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          setLastSync(time);
          setSyncStatus('success');
          localStorage.setItem(`${STORAGE_PREFIX}last_sync`, time);
          
          setTimeout(() => { isInternalUpdate.current = false; }, 1000);
        }
      } else { 
        setSyncStatus('error');
        if (!silent) alert(`Pull Failed: ${result.message}`);
      }
    } catch (e) { 
      setSyncStatus('error');
    } finally { 
      if (!silent) setIsSyncing(false);
      setTimeout(() => setSyncStatus('idle'), 3000);
    }
  };

  const pushToCloud = async (silent = false) => {
    if (!adminSettings.syncKey || isSyncing) return;
    if (!silent) setIsSyncing(true);
    
    const payload = {
      lastModified: new Date().toISOString(),
      data: { users, tasks, recipes, targets, taskLogs, dialInLogs, wastageLogs, managerReports }
    };
    
    try {
      const res = await fetch(`${JSONBIN_ENDPOINT}/${adminSettings.syncKey}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'X-Master-Key': JSONBIN_KEY.trim()
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setLastSync(time);
        setSyncStatus('success');
        localStorage.setItem(`${STORAGE_PREFIX}last_sync`, time);
      } else { 
        setSyncStatus('error');
      }
    } catch (e) { 
      setSyncStatus('error');
    } finally { 
      if (!silent) setIsSyncing(false); 
      setTimeout(() => setSyncStatus('idle'), 3000);
    }
  };

  // BACKGROUND SYNC: Polling every 5 minutes (300,000ms)
  useEffect(() => {
    if (isAuthenticated && adminSettings.syncKey) {
      pullFromCloud(true);
      const interval = setInterval(() => {
        pullFromCloud(true);
      }, 300000); // 5 minutes
      return () => clearInterval(interval);
    }
  }, [isAuthenticated, adminSettings.syncKey]);

  // AUTO-PUSH: Trigger a push when key data changes locally
  useEffect(() => {
    if (isAuthenticated && !isInternalUpdate.current) {
      const timeout = setTimeout(() => {
        pushToCloud(true);
      }, 2000); // 2 second debounce for local stability
      return () => clearTimeout(timeout);
    }
  }, [taskLogs, dialInLogs, wastageLogs, managerReports, tasks, users, targets]);

  const recordInteraction = () => {
    lastInteractionTime.current = Date.now();
  };

  const toggleTask = (taskId: string) => {
    if (!currentUser) return;
    recordInteraction();
    setTaskLogs(prev => {
      const isCurrentlyCompleted = prev.some(l => l.taskId === taskId && l.date === todayStr);
      if (isCurrentlyCompleted) {
        return prev.filter(l => !(l.taskId === taskId && l.date === todayStr));
      } else {
        return [...prev, { 
          id: Math.random().toString(36).substr(2, 9), 
          taskId, 
          date: todayStr, 
          completedAt: new Date().toISOString(), 
          completedBy: currentUser.name 
        }];
      }
    });
  };

  const addDialIn = (log: Omit<DialInLog, 'id' | 'timestamp' | 'staffName'>) => {
    if (!currentUser) return;
    recordInteraction();
    setDialInLogs(prev => [...prev, { 
      ...log, 
      id: Math.random().toString(36).substr(2, 9), 
      timestamp: new Date().toISOString(), 
      staffName: currentUser.name 
    }]);
    setCurrentView('home');
  };

  const addWaste = (log: Omit<WastageLog, 'id' | 'date' | 'loggedBy'>) => {
    if (!currentUser) return;
    recordInteraction();
    setWastageLogs(prev => [...prev, { 
      ...log, 
      id: Math.random().toString(36).substr(2, 9), 
      date: todayStr, 
      loggedBy: currentUser.name 
    }]);
  };

  // ... (Other functions like initializeVault, logout, etc. remain same as previous working state)
  const logout = () => { setIsAuthenticated(false); setCurrentUser(null); setCurrentView('home'); setLoginPin(''); };
  const handleLoginPin = (num: string) => setLoginPin(prev => prev.length >= 4 ? prev : prev + num);
  
  useEffect(() => {
    if (loginPin.length === 4) {
      const timer = setTimeout(() => {
        const identifiedUser = users.find(u => u.pin === loginPin);
        if (identifiedUser) {
          setCurrentUser(identifiedUser);
          setIsAuthenticated(true);
          setLoginPin('');
        } else {
          setLoginError(true);
          setLoginPin('');
          setTimeout(() => setLoginError(false), 3000);
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [loginPin, users]);

  const addReport = (report: Omit<ManagerReport, 'id' | 'date'>) => {
    recordInteraction();
    setManagerReports(prev => [...prev, { ...report, id: Math.random().toString(36).substr(2, 9), date: todayStr }]);
    setCurrentView('home');
  };

  const initializeVault = async () => {
    setIsSyncing(true);
    const payload = {
      lastModified: new Date().toISOString(),
      data: { users, tasks, recipes, targets, taskLogs, dialInLogs, wastageLogs, managerReports }
    };
    try {
      const res = await fetch(JSONBIN_ENDPOINT, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'X-Master-Key': JSONBIN_KEY.trim(),
          'X-Bin-Private': 'true',
          'X-Bin-Name': `Cocoa_Vault`
        },
        body: JSON.stringify(payload)
      });
      const result = await res.json();
      if (res.ok && result.metadata?.id) {
        updateAdminSettings({ ...adminSettings, syncKey: result.metadata.id });
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setLastSync(time);
        setSyncStatus('success');
        localStorage.setItem(`${STORAGE_PREFIX}last_sync`, time);
        alert(`Cloud storage link established!\nBin ID: ${result.metadata.id}`);
      } else {
        setSyncStatus('error');
        alert(`Cloud Auth Error: ${result.message || 'Check Master Key authorization.'}`);
      }
    } catch (e) {
      setSyncStatus('error');
      alert("Connectivity Error: Could not reach JSONBin server.");
    } finally {
      setIsSyncing(false);
      setTimeout(() => setSyncStatus('idle'), 3000);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen relative flex items-center justify-center p-4 md:p-6 overflow-hidden font-sans">
        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] scale-105 animate-slow-zoom" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511081692775-05d0f180a065?q=80&w=2000&auto=format&fit=crop')" }}>
          <div className="absolute inset-0 bg-[#0E291F]/50 backdrop-blur-[2px]"></div>
        </div>
         <div className="w-full max-w-sm md:max-w-md space-y-10 animate-in fade-in zoom-in-95 duration-1000 relative z-10">
            <div className="flex flex-col items-center text-center space-y-5">
              <BrandLogo variant="gold" className="scale-110 md:scale-[1.8] mb-8" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-tight italic">Staff Terminal</h2>
            </div>
            <div className={`bg-white/10 backdrop-blur-3xl border border-white/20 p-8 md:p-12 rounded-[4rem] shadow-2xl transition-all duration-300 ${loginError ? 'ring-4 ring-red-500/50' : ''}`}>
              <div className="flex justify-center gap-4 mb-10">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-[2rem] border-2 flex items-center justify-center transition-all duration-500 ${loginPin.length > i ? 'bg-cocoa-gold border-cocoa-gold scale-110' : 'bg-white/5 border-white/10'}`}>
                    {loginPin.length > i && <div className="w-4 h-4 bg-[#0E291F] rounded-full animate-in zoom-in-50"></div>}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-4">
                {['1','2','3','4','5','6','7','8','9','C','0','⌫'].map(key => (
                  <button key={key} type="button" onClick={() => key === 'C' ? setLoginPin('') : key === '⌫' ? setLoginPin(prev => prev.slice(0, -1)) : handleLoginPin(key)}
                    className="h-16 md:h-20 rounded-3xl bg-white/5 border border-white/10 text-white font-black text-xl flex items-center justify-center hover:bg-cocoa-gold hover:text-[#0E291F] transition-all active:scale-90">{key}</button>
                ))}
              </div>
            </div>
            {loginError && <p className="text-center text-red-400 font-black text-[10px] uppercase tracking-widest animate-pulse">Invalid Credentials</p>}
         </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <Navbar 
        onMenuClick={() => setIsSidebarOpen(true)} 
        user={currentUser!} 
        onSwitchUser={logout} 
        onNavigate={setCurrentView}
        isCloudConnected={!!adminSettings.syncKey}
        isSyncing={isSyncing}
        lastSync={lastSync}
        onSync={() => pullFromCloud(false)}
      />
      {isSyncing && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] bg-cocoa-gold text-cocoa-green px-6 py-2 rounded-full shadow-2xl font-black text-[10px] uppercase tracking-[0.2em] border-2 border-white animate-in slide-in-from-top-4">
          Syncing Café State...
        </div>
      )}
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} currentView={currentView} onNavigate={(v) => { recordInteraction(); setCurrentView(v); setIsSidebarOpen(false); }} userRole={currentUser!.role} />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {currentView === 'home' && <DashboardView tasks={todayTasks} completedIds={completedTodayIds} onNavigate={setCurrentView} recentDialIn={dialInLogs[dialInLogs.length - 1]} targets={targets} reports={managerReports} />}
          {currentView === 'checklist' && <ChecklistView tasks={todayTasks} completedIds={completedTodayIds} onToggle={toggleTask} logs={taskLogs} />}
          {currentView === 'dialin' && <DialInView onSubmit={addDialIn} targets={targets} />}
          {currentView === 'recipes' && <RecipeView recipes={recipes} />}
          {currentView === 'wastage' && <WastageView onSubmit={addWaste} logs={wastageLogs} currentUser={currentUser!} />}
          {currentView === 'manager' && currentUser!.role === 'Admin' && <ManagerView onSubmit={addReport} reports={managerReports} logs={{ tasks: taskLogs, dial: dialInLogs, waste: wastageLogs }} adminSettings={adminSettings} />}
          {currentView === 'invoicing' && currentUser!.role === 'Admin' && <InvoicingView />}
          {currentView === 'admin_panel' && currentUser!.role === 'Admin' && (
             <AdminPanelView 
                tasks={tasks} setTasks={setTasks} recipes={recipes} setRecipes={setRecipes} wastageLogs={wastageLogs} managerReports={managerReports} adminSettings={adminSettings} updateAdminSettings={updateAdminSettings} targets={targets} setTargets={setTargets}
                onRepairTeam={() => setUsers(INITIAL_USERS)} onPush={() => pushToCloud(false)} onPull={() => pullFromCloud(false)} onInitialize={initializeVault} lastSync={lastSync} onImport={(json) => { recordInteraction(); /* import logic */ }} onGetState={() => JSON.stringify({})} isSyncing={isSyncing}
              />
          )}
          {currentView === 'team' && currentUser!.role === 'Admin' && <UserManagementView users={users} onAddUser={(u) => { recordInteraction(); setUsers(prev => [...prev, { ...u, id: Math.random().toString(36).substr(2, 9) }]); }} onUpdateUser={(u) => { recordInteraction(); setUsers(prev => prev.map(x => x.id === u.id ? u : x)); }} onRemoveUser={(id) => { recordInteraction(); setUsers(prev => prev.filter(x => x.id !== id)); }} activeUserId={currentUser!.id} currentUserRole={currentUser!.role} onSelectUser={() => {}} />}
        </main>
      </div>
    </div>
  );
};

export default App;
