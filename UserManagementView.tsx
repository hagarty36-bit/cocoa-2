
import React, { useState } from 'react';
import { User, Role } from '../types';

interface UserManagementViewProps {
  users: User[];
  onAddUser: (user: Omit<User, 'id'>) => void;
  onUpdateUser: (user: User) => void;
  onRemoveUser: (userId: string) => void;
  onSelectUser: (user: User) => void;
  activeUserId: string;
  currentUserRole: Role;
}

const UserManagementView: React.FC<UserManagementViewProps> = ({ users, onAddUser, onUpdateUser, onRemoveUser, activeUserId, currentUserRole }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    role: 'Staff' as Role,
    pin: ''
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || formData.pin.length !== 4) {
        alert("Please provide a name and a 4-digit PIN.");
        return;
    }
    if (users.some(u => u.pin === formData.pin)) {
        alert("This PIN is already assigned. Each staff member needs a unique code.");
        return;
    }
    onAddUser(formData);
    setFormData({ name: '', role: 'Staff', pin: '' });
    setIsAdding(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    
    // Check if new PIN conflicts with another user (excluding current editing user)
    if (users.some(u => u.pin === editingUser.pin && u.id !== editingUser.id)) {
        alert("This PIN is already assigned to another user.");
        return;
    }

    onUpdateUser(editingUser);
    setEditingUser(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
        <div className="space-y-2">
          <h2 className="text-5xl font-serif font-bold text-cocoa-green">Team Roster</h2>
          <p className="text-stone-500 font-medium italic">Command center for personnel and credentials.</p>
        </div>
        {currentUserRole === 'Admin' && (
          <button 
            onClick={() => { setIsAdding(!isAdding); setEditingUser(null); }}
            className="bg-cocoa-green text-cocoa-gold px-10 py-5 rounded-[2.5rem] font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:scale-105 active:scale-95 transition-all"
          >
            {isAdding ? 'Cancel' : 'Onboard New Staff'}
          </button>
        )}
      </header>

      {isAdding && (
        <form onSubmit={handleAddSubmit} className="bg-white p-12 rounded-[4rem] shadow-2xl border border-cocoa-gold/10 space-y-10 animate-in slide-in-from-top-4 duration-300">
          <div className="text-center space-y-2">
             <h3 className="text-3xl font-serif font-bold text-cocoa-green">Add New Member</h3>
             <p className="text-[10px] font-black uppercase text-stone-400 tracking-widest">Create security credentials</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 px-4">Legal Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-8 bg-cocoa-cream-dark/50 rounded-4xl border-none focus:ring-4 focus:ring-cocoa-gold/20 font-bold text-cocoa-green text-lg"
                placeholder="Full Name"
                required
              />
            </div>
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 px-4">System Role</label>
              <select 
                value={formData.role}
                onChange={e => setFormData({ ...formData, role: e.target.value as Role })}
                className="w-full p-8 bg-cocoa-cream-dark/50 rounded-4xl border-none focus:ring-4 focus:ring-cocoa-gold/20 font-bold text-cocoa-green appearance-none text-lg"
              >
                <option value="Staff">Staff / Barista</option>
                <option value="Admin">Manager / Owner</option>
              </select>
            </div>
          </div>
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 px-4 text-center block">4-Digit PIN</label>
            <input 
              type="text" 
              maxLength={4}
              value={formData.pin}
              onChange={e => setFormData({ ...formData, pin: e.target.value.replace(/\D/g, '') })}
              className="w-full p-10 bg-cocoa-cream-dark/50 rounded-5xl border-none font-mono text-center text-5xl font-black text-cocoa-green tracking-[0.6em]"
              placeholder="0000"
              required
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-cocoa-green text-cocoa-gold py-8 rounded-5xl font-black text-xs uppercase tracking-[0.4em] shadow-2xl hover:bg-cocoa-green-light hover:scale-[1.01] transition-all"
          >
            Authorize Personnel
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-2 md:px-0">
        {users.map(user => {
          const isActive = user.id === activeUserId;
          return (
            <div 
              key={user.id} 
              className={`group p-10 rounded-[3.5rem] border-2 transition-all duration-700 relative flex flex-col items-center text-center space-y-6 ${
                isActive 
                  ? 'bg-cocoa-green text-cocoa-gold border-cocoa-gold shadow-[0_40px_80px_-15px_rgba(14,41,31,0.5)]' 
                  : 'bg-white border-white shadow-2xl hover:border-cocoa-gold/40 hover:-translate-y-2'
              }`}
            >
              {isActive && (
                <div className="absolute top-8 right-8 flex items-center gap-2">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-[8px] font-black uppercase tracking-widest text-cocoa-gold">Active Session</span>
                </div>
              )}
              
              <div className={`w-24 h-24 rounded-[2.5rem] flex items-center justify-center text-4xl font-black shadow-inner transition-all duration-700 group-hover:scale-110 group-hover:rotate-3 ${
                isActive ? 'bg-white/10 text-cocoa-gold' : 'bg-cocoa-cream-dark text-cocoa-green'
              }`}>
                {user.name.charAt(0)}
              </div>
              
              <div className="space-y-1">
                <h3 className={`text-2xl font-serif font-bold tracking-tight ${isActive ? 'text-white' : 'text-cocoa-green'}`}>{user.name}</h3>
                <p className={`text-[10px] font-black uppercase tracking-[0.25em] ${isActive ? 'text-cocoa-gold/70' : 'text-stone-400'}`}>{user.role}</p>
              </div>

              {currentUserRole === 'Admin' && (
                <div className="w-full flex gap-3 pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <button 
                      onClick={() => setEditingUser(user)}
                      className={`flex-1 py-4 rounded-2xl font-black text-[9px] uppercase tracking-widest transition-all ${isActive ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-stone-50 text-cocoa-green hover:bg-cocoa-gold/20'}`}
                  >
                      Edit
                  </button>
                  {!isActive && (
                    <button 
                        onClick={() => onRemoveUser(user.id)}
                        disabled={users.length <= 1}
                        className="flex-1 py-4 bg-red-50 text-red-500 rounded-2xl font-black text-[9px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
                    >
                        Revoke
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Edit Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-cocoa-green/90 backdrop-blur-xl z-[100] flex items-center justify-center p-6 overflow-y-auto">
          <form onSubmit={handleEditSubmit} className="bg-white w-full max-w-2xl rounded-[4rem] p-12 md:p-20 shadow-4xl space-y-12 animate-in zoom-in-95 duration-500">
             <header className="text-center space-y-4">
                 <div className="w-20 h-20 bg-cocoa-gold rounded-3xl mx-auto flex items-center justify-center text-cocoa-green text-3xl font-black">
                   {editingUser.name.charAt(0)}
                 </div>
                 <div className="space-y-1">
                    <h3 className="text-5xl font-serif font-bold text-cocoa-green tracking-tight italic">Edit Profile</h3>
                    <p className="text-[10px] font-black uppercase text-stone-400 tracking-[0.3em]">Updating credentials for {editingUser.name}</p>
                 </div>
             </header>

             <div className="space-y-8">
                <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-stone-400 px-6">Staff Name</label>
                    <input 
                      type="text" 
                      value={editingUser.name} 
                      onChange={e => setEditingUser({...editingUser, name: e.target.value})} 
                      className="w-full p-8 bg-stone-50 rounded-4xl border-none font-bold text-cocoa-green shadow-inner text-xl" 
                    />
                </div>
                <div className="grid grid-cols-2 gap-8">
                   <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-stone-400 px-6">System Access</label>
                      <select 
                        value={editingUser.role} 
                        onChange={e => setEditingUser({...editingUser, role: e.target.value as Role})} 
                        className="w-full p-8 bg-stone-50 rounded-4xl border-none font-bold text-cocoa-green shadow-inner appearance-none text-lg"
                      >
                         <option value="Staff">Staff</option>
                         <option value="Admin">Admin</option>
                      </select>
                   </div>
                   <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-stone-400 px-6">Security PIN</label>
                      <input 
                        type="text" 
                        maxLength={4} 
                        value={editingUser.pin} 
                        onChange={e => setEditingUser({...editingUser, pin: e.target.value.replace(/\D/g, '')})} 
                        className="w-full p-8 bg-stone-50 rounded-4xl border-none font-mono text-center font-black text-cocoa-green shadow-inner text-2xl tracking-[0.4em]" 
                      />
                   </div>
                </div>
             </div>

             <div className="flex gap-4 pt-6">
                <button type="button" onClick={() => setEditingUser(null)} className="flex-1 py-6 text-stone-400 font-black text-[11px] uppercase tracking-widest hover:text-red-500 transition-colors">Discard</button>
                <button type="submit" className="flex-[2] py-6 bg-cocoa-green text-cocoa-gold rounded-4xl font-black text-[11px] uppercase tracking-[0.4em] shadow-3xl hover:scale-[1.02] transition-all">Save Changes</button>
             </div>
          </form>
        </div>
      )}
      
      <div className="p-12 bg-cocoa-green rounded-[4rem] text-center space-y-4 border border-cocoa-gold/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(228,213,178,0.1)_0%,transparent_60%)]"></div>
          <p className="text-sm font-black uppercase tracking-[0.4em] text-cocoa-gold relative z-10">Vault Integrity</p>
          <p className="text-stone-400 text-lg max-w-lg mx-auto italic leading-relaxed relative z-10">Only administrators can modify roles and terminal credentials to maintain operational security.</p>
      </div>
    </div>
  );
};

export default UserManagementView;
