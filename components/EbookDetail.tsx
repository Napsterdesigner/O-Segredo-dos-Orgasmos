
import React from 'react';
import { Ebook } from '../types';
import { ArrowLeft, Download, BookOpen, Clock, FileText, Share2 } from 'lucide-react';
import { Button } from './Button';

interface EbookDetailProps {
  ebook: Ebook;
  onBack: () => void;
}

export const EbookDetail: React.FC<EbookDetailProps> = ({ ebook, onBack }) => {
  return (
    <div className="animate-fade-in max-w-5xl mx-auto">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center gap-2 text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Voltar para a biblioteca</span>
      </button>

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl dark:shadow-none border border-gray-100 dark:border-slate-800 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12">
          
          {/* Cover Image Section - Updated Aspect Ratio */}
          <div className="md:col-span-5 relative bg-slate-100 dark:bg-slate-800">
            <div className="w-full aspect-[16/25] relative">
              <img 
                src={ebook.coverUrl} 
                alt={ebook.title} 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden pointer-events-none" />
          </div>

          {/* Details Section */}
          <div className="md:col-span-7 p-8 md:p-12 flex flex-col">
            
            <div className="flex justify-between items-start mb-6">
               <div>
                 <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                  {ebook.title}
                 </h1>
                 <p className="text-brand-600 dark:text-brand-400 font-medium text-lg">
                   {ebook.author}
                 </p>
               </div>
               <button className="p-3 rounded-full bg-gray-50 dark:bg-slate-800 text-slate-500 hover:text-brand-600 transition-colors">
                 <Share2 size={20} />
               </button>
            </div>

            {/* Meta Data */}
            <div className="flex gap-6 mb-8 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <FileText size={18} />
                <span>{ebook.pages} Páginas</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>~{(ebook.pages * 1.5).toFixed(0)} min leitura</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded text-xs font-bold">PDF</span>
              </div>
            </div>

            {/* Description */}
            <div className="prose dark:prose-invert max-w-none mb-10 text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>{ebook.fullDescription}</p>
              <p className="mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            </div>

            {/* Actions */}
            <div className="mt-auto flex flex-col sm:flex-row gap-4">
              <Button 
                className="flex-1 py-4 text-lg" 
                onClick={() => window.open(ebook.readUrl, '_blank')}
              >
                <BookOpen size={20} />
                Ler Agora
              </Button>
              <Button 
                variant="outline" 
                className="flex-1 py-4 text-lg"
                onClick={() => window.open(ebook.downloadUrl, '_blank')}
              >
                <Download size={20} />
                Download PDF
              </Button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
