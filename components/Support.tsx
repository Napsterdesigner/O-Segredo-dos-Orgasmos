import React, { useState } from 'react';
import { X, MessageCircle, HelpCircle, Send } from 'lucide-react';
import { Button } from './Button';
import { FAQ_ITEMS } from '../constants';

interface SupportProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Support: React.FC<SupportProps> = ({ isOpen, onClose }) => {
  const [ticketMessage, setTicketMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setTicketMessage('');
    }, 3000);
  };

  const whatsappNumber = "258862575140";
  const message = encodeURIComponent("Ola, preciso de ajuda com o produto O Segredo dos Orgasmos");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Sidebar Panel */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white dark:bg-slate-900 shadow-2xl z-50 transform transition-transform duration-300 ease-out border-l dark:border-slate-800 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b dark:border-slate-800 flex justify-between items-center bg-gray-50 dark:bg-slate-900/50">
            <h2 className="text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
              <HelpCircle className="text-brand-500" />
              Central de Ajuda
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-500 dark:text-slate-400">
              <X size={20} />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            
            {/* WhatsApp CTA */}
            <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/30 p-4 rounded-2xl text-center">
              <h3 className="font-semibold text-green-800 dark:text-green-400 mb-2">Precisa de resposta rápida?</h3>
              <p className="text-sm text-green-700 dark:text-green-300 mb-4">Nosso time está online agora.</p>
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-medium transition-colors"
              >
                <MessageCircle size={18} />
                Chamar no WhatsApp
              </a>
            </div>

            {/* FAQ */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">Perguntas Frequentes</h3>
              <div className="space-y-3">
                {FAQ_ITEMS.map((item, index) => (
                  <div key={index} className="border dark:border-slate-800 rounded-xl p-4 hover:shadow-sm transition-shadow">
                    <p className="font-medium text-brand-600 dark:text-brand-400 text-sm mb-1">{item.q}</p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ticket Form */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">Abrir Ticket</h3>
              <form onSubmit={handleSendTicket} className="space-y-3">
                <textarea 
                  className="w-full bg-gray-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white resize-none h-32"
                  placeholder="Descreva seu problema..."
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  required
                />
                <Button fullWidth disabled={showSuccess}>
                  {showSuccess ? 'Enviado com Sucesso!' : (
                    <>
                      <Send size={18} />
                      Enviar Solicitação
                    </>
                  )}
                </Button>
              </form>
            </div>

          </div>

          {/* Footer */}
          <div className="p-4 border-t dark:border-slate-800 text-center text-xs text-slate-400">
            Suporte disponível Seg-Sex, 09h às 18h
          </div>
        </div>

      </div>
    </>
  );
};