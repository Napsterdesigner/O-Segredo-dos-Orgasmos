import React, { useState } from 'react';
import { Ebook } from '../types';
import { Search, Download, BookOpen, Star } from 'lucide-react';
import { Button } from './Button';

interface DashboardProps {
  ebooks: Ebook[];
  onSelectEbook: (ebook: Ebook) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ ebooks, onSelectEbook }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEbooks = ebooks.filter(ebook => 
    ebook.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    ebook.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Search Bar Section */}
      <div className="relative max-w-2xl mx-auto">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
          placeholder="Busque por título ou assunto..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Title */}
      <div className="flex items-center justify-between mt-12 mb-6">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Seus E-books</h2>
        <span className="text-sm text-slate-500 dark:text-slate-400">{filteredEbooks.length} títulos disponíveis</span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
        {filteredEbooks.map((ebook) => (
          <div 
            key={ebook.id} 
            className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-brand-500/10 dark:hover:shadow-black/40 transition-all duration-300 flex flex-col"
          >
            {/* Image Wrapper - Updated for 1600x2500 aspect ratio (16:25) */}
            <div 
              className="relative w-full aspect-[16/25] overflow-hidden bg-gray-100 dark:bg-slate-800 cursor-pointer"
              onClick={() => onSelectEbook(ebook)}
            >
              <img 
                src={ebook.coverUrl} 
                alt={ebook.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">{ebook.author}</span>
                <div className="flex items-center text-yellow-400">
                  <Star size={14} fill="currentColor" />
                  <span className="ml-1 text-xs font-medium text-slate-500">4.9</span>
                </div>
              </div>
              
              <h3 
                className="text-xl font-bold text-slate-900 dark:text-white mb-2 leading-tight cursor-pointer hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                onClick={() => onSelectEbook(ebook)}
              >
                {ebook.title}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3 mb-6 flex-1">
                {ebook.description}
              </p>

              <div className="flex gap-3 mt-auto">
                 <button 
                  onClick={() => window.open(ebook.downloadUrl, '_blank')}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium border border-gray-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                 >
                   <Download size={16} />
                   Baixar
                 </button>
                 <button 
                   onClick={() => window.open(ebook.readUrl, '_blank')}
                   className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-900/30 transition-colors"
                 >
                   <BookOpen size={16} />
                   Ler
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredEbooks.length === 0 && (
        <div className="text-center py-20">
          <p className="text-slate-400 text-lg">Nenhum e-book encontrado para sua busca.</p>
        </div>
      )}
    </div>
  );
};