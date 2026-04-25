import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Shield, LogOut, Trash2, Github, Twitter, MapPin } from 'lucide-react';

export default function Profile() {
  const { profile, signOut } = useAuth();

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-10">
        <header>
          <h1 className="text-3xl font-bold text-white tracking-tight">Profile Settings</h1>
          <p className="text-zinc-500">Manage your identity and subscription preferences.</p>
        </header>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-1 flex flex-col items-center">
             <div className="relative group cursor-pointer">
                <img 
                  src={profile?.photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'} 
                  alt={profile?.displayName}
                  className="w-32 h-32 rounded-full border-4 border-zinc-900 object-cover shadow-2xl"
                />
                <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                  <span className="text-xs font-bold text-white uppercase tracking-widest">Update</span>
                </div>
             </div>
             <h2 className="mt-6 text-xl font-bold text-white">{profile?.displayName}</h2>
             <p className="text-zinc-500 text-sm mb-6">{profile?.email}</p>
             
             <button 
              onClick={signOut}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 hover:text-red-400 hover:border-red-900/50 transition-all font-medium"
             >
               <LogOut className="w-4 h-4" />
               Sign Out
             </button>
          </div>

          <div className="md:col-span-2 space-y-8">
             {/* General Info */}
             <div className="p-8 rounded-3xl bg-zinc-900/30 border border-zinc-900 space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500">General Information</h3>
                
                <div className="grid gap-6">
                  <div className="space-y-2">
                    <label className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Display Name</label>
                    <div className="px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-white font-medium flex items-center gap-3">
                      <User className="w-4 h-4 text-zinc-600" />
                      {profile?.displayName}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Email Address</label>
                    <div className="px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-400 font-medium flex items-center gap-3">
                      <Mail className="w-4 h-4 text-zinc-600" />
                      {profile?.email}
                      <span className="ml-auto text-[10px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full border border-green-500/20">Verified</span>
                    </div>
                  </div>
                </div>
             </div>

             {/* Connection Placeholder */}
             <div className="p-8 rounded-3xl bg-zinc-900/30 border border-zinc-900 space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Connected Services</h3>
                <div className="space-y-3">
                   <div className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-2xl group hover:border-zinc-700 transition-colors">
                      <div className="flex items-center gap-4">
                        <Github className="w-5 h-5" />
                        <span className="text-sm text-zinc-400">GitHub</span>
                      </div>
                      <button className="text-xs font-bold text-blue-500 uppercase tracking-widest hover:underline">Connect</button>
                   </div>
                   <div className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-2xl group hover:border-zinc-700 transition-colors">
                      <div className="flex items-center gap-4">
                        <Twitter className="w-5 h-5" />
                        <span className="text-sm text-zinc-400">Twitter (X)</span>
                      </div>
                      <button className="text-xs font-bold text-blue-500 uppercase tracking-widest hover:underline">Connect</button>
                   </div>
                </div>
             </div>

             <button className="w-full py-4 text-sm font-bold text-zinc-700 hover:text-red-500 uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2">
               <Trash2 className="w-4 h-4" />
               Delete Account
             </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
