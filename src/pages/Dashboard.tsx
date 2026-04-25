import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import { AI_TOOLS } from '../constants';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  Clock, 
  Grid2X2, 
  Zap, 
  MessageSquare, 
  BarChart3,
  FileText,
  Minimize2,
  Code,
  Mail
} from 'lucide-react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useState, useEffect } from 'react';
import { AIRequest } from '../types';
import { motion } from 'motion/react';

const iconMap: Record<string, any> = {
  FileText,
  Minimize2,
  Code,
  Mail
};

export default function Dashboard() {
  const { profile, user } = useAuth();
  const [history, setHistory] = useState<AIRequest[]>([]);

  useEffect(() => {
    if (!user) return;
    const historyRef = collection(db, 'users', user.uid, 'history');
    const q = query(historyRef, orderBy('createdAt', 'desc'), limit(5));
    
    return onSnapshot(q, (snapshot) => {
      setHistory(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AIRequest)));
    });
  }, [user]);

  return (
    <DashboardLayout>
      <div className="space-y-12">
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tighter mb-2">
              Welcome back, {profile?.displayName?.split(' ')[0] ?? 'User'}
            </h1>
            <p className="text-slate-500 font-medium tracking-tight">Your generative workspace is optimized and ready.</p>
          </div>
          <div className="flex gap-4">
             <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-3">
               <Zap className="w-4 h-4 text-indigo-400" />
               <span className="text-sm font-bold text-white tracking-tight">{profile?.credits ?? 0} Credits</span>
             </div>
             <Link to="/pricing" className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-900/20">
               Refill
             </Link>
          </div>
        </header>

        {/* Tools Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
              <Grid2X2 className="w-3 h-3" />
              Intelligence Modules
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {AI_TOOLS.map((tool) => {
              const Icon = iconMap[tool.iconName];
              return (
                <Link
                  key={tool.id}
                  to={`/tools/${tool.id}`}
                  className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900 transition-all group relative overflow-hidden shadow-xl"
                >
                  <div className="absolute -right-6 -top-6 w-32 h-32 bg-indigo-500/5 blur-3xl group-hover:bg-indigo-500/10 transition-all"></div>
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 inline-block mb-6 group-hover:scale-110 transition-transform shadow-inner">
                    <Icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2 tracking-tight">
                    {tool.name}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-y-1" />
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">{tool.description}</p>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* History */}
          <section className="lg:col-span-7">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
                <Clock className="w-3 h-3" />
                Audit Log
              </h2>
            </div>
            
            <div className="space-y-4">
              {history.length > 0 ? history.map((req) => (
                <div 
                  key={req.id} 
                  className="p-5 rounded-2xl bg-slate-900/20 border border-slate-900 flex items-center justify-between group hover:bg-slate-900/40 transition-all"
                >
                  <div className="flex items-center gap-5">
                    <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                      <MessageSquare className="w-5 h-5 text-slate-500" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white truncate max-w-xs md:max-w-md tracking-tight">{req.prompt}</p>
                      <p className="text-[10px] text-slate-600 font-mono mt-1 uppercase">{new Date(req.createdAt).toDateString()}</p>
                    </div>
                  </div>
                  <Link 
                    to={`/tools/${req.toolId}`} 
                    className="p-2 text-slate-500 hover:text-white transition-colors"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </div>
              )) : (
                <div className="text-center py-16 bg-slate-900/10 rounded-[40px] border border-dashed border-slate-800">
                  <p className="text-slate-600 text-sm font-medium">System idle. Historical logs are empty.</p>
                </div>
              )}
            </div>
          </section>

          {/* Stats */}
          <section className="lg:col-span-5">
             <div className="flex items-center justify-between mb-8">
              <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
                <BarChart3 className="w-3 h-3" />
                Performance Metrics
              </h2>
            </div>
            <div className="bg-slate-900/40 rounded-[40px] border border-slate-900 p-8 shadow-2xl">
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-end mb-3">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Compute Quota</span>
                    <span className="text-sm text-indigo-400 font-mono font-bold">{profile?.credits ?? 0} / 1000 CR</span>
                  </div>
                  <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
                    <div 
                      className="bg-indigo-500 h-full rounded-full transition-all duration-1000 shadow-lg shadow-indigo-500/40" 
                      style={{ width: `${(profile?.credits ?? 0) / 10}%` }}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                   <div className="p-6 rounded-3xl bg-slate-950 border border-slate-900 shadow-inner">
                      <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-2">Total Extractions</p>
                      <p className="text-3xl font-bold text-white tracking-tighter">42</p>
                   </div>
                   <div className="p-6 rounded-3xl bg-slate-950 border border-slate-900 shadow-inner">
                      <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-2">Efficiency Boost</p>
                      <p className="text-3xl font-bold text-green-400 tracking-tighter">84%</p>
                   </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
