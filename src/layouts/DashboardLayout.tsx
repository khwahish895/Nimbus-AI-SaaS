import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  
  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 font-sans overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-slate-950/50 border-b border-slate-800 flex items-center justify-between px-8 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span>Workspace</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-slate-200 font-medium tracking-tight">Content Architect</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 text-green-400 rounded-full text-xs font-medium border border-green-500/20">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              API Online
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-white shadow-sm">
              {user?.displayName?.split(' ').map(n => n[0]).join('') || 'U'}
            </div>
          </div>
        </header>
        
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex-1 overflow-y-auto p-8"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
