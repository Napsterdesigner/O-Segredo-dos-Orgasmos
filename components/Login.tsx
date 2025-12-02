import React, { useState } from 'react';
import { Eye, EyeOff, Lock, User, Phone, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { APP_NAME } from '../constants';

interface LoginProps {
  onLogin: (name: string) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState<'name' | 'phone'>('name');
  const [showPassword, setShowPassword] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No validation as requested, just pass the value or a default name
    const displayName = activeTab === 'name' && inputValue ? inputValue : 'Membro VIP';
    onLogin(displayName);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background with blur and depth */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-40 scale-105"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2940&auto=format&fit=crop)' }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-slate-950/80 to-slate-900/60" />

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-md px-4">
        
        {/* Header Text */}
        <div className="text-center mb-8 space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight drop-shadow-lg">
            {APP_NAME}
          </h1>
          <p className="text-gray-300 text-lg font-light tracking-wide">
            Descubra o prazer do conhecimento.
          </p>
        </div>

        {/* Glass Card */}
        <div className="glass-panel p-8 rounded-3xl shadow-2xl backdrop-blur-xl bg-white/5 border border-white/10">
          
          {/* Tabs */}
          <div className="flex bg-black/20 p-1 rounded-xl mb-8">
            <button
              onClick={() => setActiveTab('name')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                activeTab === 'name' 
                  ? 'bg-brand-600 text-white shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Nome
            </button>
            <button
              onClick={() => setActiveTab('phone')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                activeTab === 'phone' 
                  ? 'bg-brand-600 text-white shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Telefone
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Input Field */}
            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-500 group-focus-within:text-brand-400 transition-colors">
                  {activeTab === 'name' ? <User size={20} /> : <Phone size={20} />}
                </div>
                <input
                  type={activeTab === 'phone' ? 'tel' : 'text'}
                  placeholder={activeTab === 'name' ? 'Seu nome completo' : '(00) 00000-0000'}
                  className="w-full bg-black/30 text-white border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 transition-all placeholder-gray-500"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
              </div>

              {/* Password Field with Show/Hide */}
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-500 group-focus-within:text-brand-400 transition-colors">
                  <Lock size={20} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Código de Acesso"
                  className="w-full bg-black/30 text-white border border-white/10 rounded-xl py-4 pl-12 pr-12 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 transition-all placeholder-gray-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <Button fullWidth className="mt-6 text-lg group bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 border-none">
              <span>Acessar</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Button>

          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-xs uppercase tracking-widest">Acesso Seguro & Privado</p>
          </div>
        </div>

      </div>
    </div>
  );
};