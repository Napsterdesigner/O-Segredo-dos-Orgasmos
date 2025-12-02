import React, { useState, useEffect } from 'react';
import { Sun, Moon, LogOut, Search, UserCircle, LifeBuoy } from 'lucide-react';
import { User, Theme } from '../types';
import { APP_NAME } from '../constants';
import { Support } from './Support';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as Theme) || 'light';
    }
    return 'light';
  });

  const [isSupportOpen, setIsSupportOpen] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-slate-950 transition-colors duration-500">
      
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="hidden md:block font-bold text-lg text-slate-800 dark:text-white tracking-tight">
              {APP_NAME}
            </span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3 md:gap-6">
            
            {/* User Greeting (Hidden on mobile small) */}
            <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-gray-100 dark:bg-slate-800 py-1.5 px-4 rounded-full">
              <UserCircle size={18} />
              <span>Olá, {user.name}</span>
            </div>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-all"
              aria-label="Alternar tema"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {/* Support Trigger (Desktop) */}
            <button 
              onClick={() => setIsSupportOpen(true)}
              className="hidden md:flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-500 transition-colors"
            >
              <LifeBuoy size={18} />
              Suporte
            </button>

            {/* Logout */}
            <button 
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} {APP_NAME}. Todos os direitos reservados.
          </p>
          <div className="mt-4 flex justify-center gap-4 md:hidden">
             <button onClick={() => setIsSupportOpen(true)} className="text-sm text-brand-600 font-medium">
               Precisa de Ajuda?
             </button>
          </div>
        </div>
      </footer>

      {/* Support Sidebar */}
      <Support isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
      
      {/* Mobile Floating Support Button */}
      <button 
        onClick={() => setIsSupportOpen(true)}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-brand-600 text-white rounded-full shadow-2xl flex items-center justify-center z-30 hover:scale-105 transition-transform"
      >
        <LifeBuoy size={28} />
      </button>

    </div>
  );
};