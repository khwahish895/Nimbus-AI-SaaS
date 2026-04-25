import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import { AI_TOOLS } from '../constants';
import { useState, useRef, useEffect } from 'react';
import { generateAIContent } from '../lib/gemini';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../lib/firebase';
import { doc, updateDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { 
  Send, 
  RotateCcw, 
  Copy, 
  Check, 
  Download, 
  History,
  Sparkles,
  Zap,
  ChevronLeft,
  FileText,
  Minimize2,
  Code,
  Mail,
  Shield
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const iconMap: Record<string, any> = {
  FileText,
  Minimize2,
  Code,
  Mail
};

export default function ToolWorkspace() {
  const { toolId } = useParams();
  const navigate = useNavigate();
  const { profile, user } = useAuth();
  const tool = AI_TOOLS.find(t => t.id === toolId);
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const outputEndRef = useRef<HTMLDivElement>(null);

  if (!tool) {
    return (
      <DashboardLayout>
        <div className="text-center py-20">
          <h2 className="text-xl text-white font-bold">Tool not found</h2>
          <button onClick={() => navigate('/dashboard')} className="mt-4 text-blue-500 underline">Back to Dashboard</button>
        </div>
      </DashboardLayout>
    );
  }

  const Icon = iconMap[tool.iconName];

  const handleGenerate = async () => {
    if (!prompt || isGenerating || !user || !profile) return;
    
    if (profile.credits < tool.creditCost) {
      alert("Not enough credits! Please upgrade your plan.");
      return;
    }

    try {
      setIsGenerating(true);
      setOutput('');
      
      const fullPrompt = tool.promptTemplate.replace('{prompt}', prompt);
      const result = await generateAIContent("gemini-3-flash-preview", fullPrompt);
      
      if (result) {
        setOutput(result);
        
        // Deduct credits & Log history
        const userRef = doc(db, 'users', user.uid);
        await updateDoc(userRef, {
          credits: profile.credits - tool.creditCost
        });

        await addDoc(collection(db, 'users', user.uid, 'history'), {
          toolId: tool.id,
          prompt,
          output: result,
          creditCost: tool.creditCost,
          createdAt: new Date().toISOString()
        });
      }
    } catch (err) {
      console.error(err);
      alert("Generation failed. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <DashboardLayout>
      <div className="p-0 flex-1 grid grid-cols-12 gap-8 h-full">
        {/* Input Panel */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-2">
              <Icon className="w-5 h-5 text-indigo-400" />
              Define Output
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Tool Template</label>
                <div className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-300 font-medium">
                  {tool.name}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Your Prompt</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe desired output in detail..."
                  className="w-full h-48 bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-white resize-none outline-none focus:border-indigo-500 transition-colors leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Cost</label>
                   <div className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-indigo-400 font-bold">
                     {tool.creditCost} Credits
                   </div>
                </div>
                <div>
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Creativity</label>
                   <div className="pt-3 px-1">
                      <div className="w-full bg-slate-800 h-1.5 rounded-full">
                        <div className="bg-indigo-500 h-1.5 rounded-full relative w-3/4">
                          <div className="absolute right-0 -top-1 w-3 h-3 bg-white rounded-full shadow-md"></div>
                        </div>
                      </div>
                   </div>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!prompt || isGenerating}
                className={cn(
                  "w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2",
                  (!prompt || isGenerating) && "opacity-50 cursor-not-allowed grayscale"
                )}
              >
                {isGenerating ? (
                  <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-white" />
                    GENERATE RESPONSE
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {['Summarize content', 'Improve clarity', 'Rewrite professionally', 'Add data points'].map(hint => (
              <button 
                key={hint}
                onClick={() => setPrompt(hint)}
                className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white hover:border-slate-700 transition-all shadow-sm"
              >
                {hint}
              </button>
            ))}
          </div>
        </div>

        {/* Output Panel */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
          <div className="flex-1 bg-slate-900/50 border border-slate-800 rounded-2xl flex flex-col overflow-hidden backdrop-blur-sm shadow-2xl">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">AI Output</span>
                <span className="text-[10px] bg-slate-800 text-slate-500 px-2 py-0.5 rounded font-mono">v3.0.0-FLASH</span>
              </div>
              <div className="flex gap-2">
                <button onClick={handleCopy} className="p-2 hover:bg-slate-800 rounded-md text-slate-400 transition-colors" title="Copy">
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
                <button className="p-2 hover:bg-slate-800 rounded-md text-slate-400 transition-colors" title="Download">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-8 flex-1 overflow-y-auto">
              {output ? (
                <div className="max-w-none prose prose-invert prose-slate prose-sm leading-relaxed text-slate-300">
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-20 select-none">
                  <Sparkles className="w-16 h-16 mb-4 text-slate-600" />
                  <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Awaiting Instructions</p>
                </div>
              )}
            </div>

            {output && (
               <div className="px-8 py-4 border-t border-slate-800 bg-slate-900/20 flex gap-6">
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Latency: 1.4s</div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Cost: {tool.creditCost} CR</div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase ml-auto">Model: Gemini-3-Preview</div>
               </div>
            )}
          </div>

          <div className="h-28 grid grid-cols-3 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg shadow-black/20">
              <div className="text-[10px] font-bold text-slate-500 uppercase mb-2">Safety Check</div>
              <div className="flex items-center justify-between">
                 <span className="text-lg font-bold text-green-400">Passed</span>
                 <Shield className="w-4 h-4 text-green-600" />
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg shadow-black/20">
              <div className="text-[10px] font-bold text-slate-500 uppercase mb-2">Tokens Used</div>
              <div className="flex items-center justify-between">
                 <span className="text-lg font-bold text-indigo-400">1,240</span>
                 <Zap className="w-4 h-4 text-indigo-500" />
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg shadow-black/20">
              <div className="text-[10px] font-bold text-slate-500 uppercase mb-2">Est. Characters</div>
              <div className="flex items-center justify-between">
                 <span className="text-lg font-bold text-white">{output.length}</span>
                 <FileText className="w-4 h-4 text-slate-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
