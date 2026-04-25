import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import { Zap, Sparkles, Shield, Rocket, ChevronsRight, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  const { signIn, user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30 font-sans">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-40 pb-24 px-4 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-indigo-500/10 to-transparent blur-[120px] pointer-events-none opacity-40"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-800 bg-slate-900/50 backdrop-blur-sm text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-10"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Next-Gen Intelligence</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-7xl md:text-9xl font-bold tracking-tighter mb-10 leading-[0.85] text-white"
          >
            Scribe your <br />
            <span className="text-slate-500">own reality.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-16 leading-relaxed font-medium"
          >
            The elite ecosystem for content architects. 
            Harness the semantic power of enterprise LLMs in a single, unified workspace.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            {user ? (
              <Link
                to="/dashboard"
                className="group flex items-center gap-2 bg-indigo-600 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-indigo-500 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-indigo-600/20"
              >
                Enter Workspace
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <button
                onClick={() => signIn()}
                className="group flex items-center gap-2 bg-white text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-slate-200 transition-all hover:scale-105 active:scale-95 shadow-xl"
              >
                Claim Free Credits
                <ChevronsRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* Stats / Proof */}
      <section className="py-20 border-y border-slate-900 bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
           {[
             { label: 'Latency', val: '1.2s' },
             { label: 'Accuracy', val: '99.4%' },
             { label: 'Uptime', val: '100%' },
             { label: 'Tokens/s', val: '240' }
           ].map((stat, i) => (
             <div key={i} className="space-y-1">
                <p className="text-3xl font-bold text-white font-mono tracking-tighter">{stat.val}</p>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Feature Bento */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Inference Velocity",
                description: "Sub-second response times across all generative modules.",
                color: "text-indigo-400"
              },
              {
                icon: Shield,
                title: "Sovereign Data",
                description: "Your prompts and outputs remain exclusively yours, encrypted at rest.",
                color: "text-indigo-400"
              },
              {
                icon: Sparkles,
                title: "Semantic Logic",
                description: "Higher reasoning capabilities for complex coding and summarization tasks.",
                color: "text-indigo-400"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="p-10 rounded-[40px] bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-all group"
              >
                <div className={`p-4 rounded-3xl bg-slate-950 border border-slate-800 inline-block mb-10 shadow-inner ${feature.color}`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-6 text-white tracking-tight">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-20 border-t border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg">Σ</div>
                <span className="font-bold text-xl tracking-tight text-white">Nimbus AI</span>
            </div>
            <div className="flex gap-12 text-slate-500 text-sm font-semibold">
                <Link to="#" className="hover:text-white transition-colors">Integrations</Link>
                <Link to="#" className="hover:text-white transition-colors">API Docs</Link>
                <Link to="#" className="hover:text-white transition-colors">Network Status</Link>
            </div>
            <div className="text-slate-600 text-[10px] font-bold tracking-[0.3em] uppercase">
                © MMXXVI NIMBUS PROTOCOL
            </div>
        </div>
      </footer>
    </div>
  );
}
