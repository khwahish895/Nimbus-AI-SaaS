import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { Zap, LayoutDashboard, LogIn, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const { user, signIn, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-1.5 bg-zinc-800 rounded-lg group-hover:bg-zinc-700 transition-colors">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-semibold text-lg tracking-tight">Nimbus AI</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="flex items-center gap-6">
              <Link to="/pricing" className="text-zinc-400 hover:text-white transition-colors text-sm font-medium">Pricing</Link>
              {user ? (
                <>
                  <Link 
                    to="/dashboard" 
                    className="flex items-center gap-2 bg-zinc-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-zinc-700 transition-all border border-zinc-700"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Link>
                  <button 
                    onClick={() => signOut()}
                    className="text-zinc-400 hover:text-white text-sm font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => signIn()}
                  className="flex items-center gap-2 bg-white text-black px-5 py-2 rounded-lg text-sm font-semibold hover:bg-zinc-200 transition-all"
                >
                  <LogIn className="w-4 h-4" />
                  Get Started
                </button>
              )}
            </div>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-zinc-400 p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-zinc-800 p-4 space-y-4">
          <Link to="/pricing" className="block text-zinc-400 py-2">Pricing</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="block text-zinc-400 py-2">Dashboard</Link>
              <button onClick={() => signOut()} className="block text-zinc-400 py-2 w-full text-left">Logout</button>
            </>
          ) : (
            <button onClick={() => signIn()} className="w-full bg-white text-black py-3 rounded-lg font-semibold">Get Started</button>
          )}
        </div>
      )}
    </nav>
  );
}
