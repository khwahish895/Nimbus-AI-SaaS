import { Link, useLocation } from 'react-router-dom';
import { AI_TOOLS } from '../constants';
import { 
  LayoutDashboard, 
  Settings, 
  CreditCard, 
  History, 
  FileText, 
  Minimize2, 
  Code, 
  Mail,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const iconMap: Record<string, any> = {
  FileText,
  Minimize2,
  Code,
  Mail
};

export default function Sidebar() {
  const location = useLocation();
  const { profile } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const mainNav = [
    { title: 'AI Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Profile', href: '/profile', icon: Settings },
  ];

  return (
    <aside className={cn(
      "h-screen bg-slate-900 border-r border-slate-800 flex flex-col flex-shrink-0 transition-all duration-300",
      isCollapsed ? "w-20" : "w-64"
    )}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">Σ</div>
          {!isCollapsed && <span className="text-xl font-bold tracking-tight text-white">Nimbus AI</span>}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="ml-auto text-slate-500 hover:text-white transition-colors"
          >
            {isCollapsed ? <PanelLeftOpen className="w-5 h-5" /> : <PanelLeftClose className="w-5 h-5" />}
          </button>
        </div>

        <nav className="space-y-1">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-all",
                location.pathname === item.href 
                  ? "bg-indigo-600/10 text-indigo-400" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
              )}
            >
              <item.icon className="w-5 h-5" />
              {!isCollapsed && <span>{item.title}</span>}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-8 mt-4">
        <div>
          {!isCollapsed && <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">AI Tools</p>}
          <div className="space-y-1">
            {AI_TOOLS.map((tool) => {
              const Icon = iconMap[tool.iconName];
              const href = `/tools/${tool.id}`;
              return (
                <Link
                  key={tool.id}
                  to={href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md transition-all group",
                    location.pathname === href 
                      ? "bg-indigo-600/10 text-indigo-400" 
                      : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {!isCollapsed && <span className="text-sm">{tool.name}</span>}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-auto p-6">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-semibold text-slate-400 uppercase">Credits</span>
            <span className="text-xs font-bold text-indigo-400">{profile?.credits ?? 0} / 1000</span>
          </div>
          <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-500 h-full transition-all duration-1000" 
              style={{ width: `${Math.min(100, ((profile?.credits ?? 0) / 1000) * 100)}%` }}
            />
          </div>
          {!isCollapsed && (
            <Link 
              to="/pricing"
              className="block w-full mt-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-center text-xs font-bold rounded-lg transition-colors"
            >
              UPGRADE PLAN
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
}
