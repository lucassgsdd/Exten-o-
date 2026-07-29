import React, { useState } from 'react';
import { Search, Send, Plus, Trash2, Edit2, Copy, Check, MessageSquare } from 'lucide-react';
import { QuickMessage, MessageCategory } from '../types';

interface MessagesScreenProps {
  messages: QuickMessage[];
  onSendMessage: (msg: QuickMessage) => void;
  onAddMessageClick: () => void;
  onEditMessage: (msg: QuickMessage) => void;
  onDeleteMessage: (id: string) => void;
}

export const MessagesScreen: React.FC<MessagesScreenProps> = ({
  messages,
  onSendMessage,
  onAddMessageClick,
  onEditMessage,
  onDeleteMessage
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories: { label: string; value: string }[] = [
    { label: 'TODOS', value: 'ALL' },
    { label: 'SAUDAÇÃO', value: 'SAUDAÇÃO' },
    { label: 'VENDAS', value: 'VENDA' },
    { label: 'UPSELL', value: 'UPSELL' },
    { label: 'SUPORTE', value: 'SUPORTE' },
  ];

  const filteredMessages = messages.filter((msg) => {
    const matchesSearch = 
      msg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.categoryTag.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = 
      selectedCategory === 'ALL' || msg.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleCopy = (msg: QuickMessage, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(msg.content);
    setCopiedId(msg.id);
    onSendMessage(msg);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0a0a0d] text-white font-rajdhani relative overflow-hidden select-none">
      
      {/* Top Search Bar */}
      <div className="p-3 bg-[#0e0e12] border-b border-[#1f242d]">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="BUSCAR RESPOSTA..."
            className="w-full bg-[#14151a] border border-[#252a36] focus:border-[#00f2ff] rounded-lg py-2 pl-9 pr-4 text-xs font-mono-tech text-white placeholder-gray-400 outline-none transition-all focus:shadow-[0_0_10px_rgba(0,242,255,0.2)] uppercase"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-xs text-gray-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

        {/* Category Pills Slider */}
        <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-3 py-1 rounded text-[11px] font-mono-tech tracking-wider whitespace-nowrap transition-all uppercase border ${
                  isActive
                    ? 'bg-[#00f2ff] text-black border-[#00f2ff] font-bold shadow-[0_0_10px_rgba(0,242,255,0.4)]'
                    : 'bg-[#121318] text-gray-300 border-[#1f242d] hover:border-[#00f2ff]/50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Messages List Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 pb-24">
        {filteredMessages.length === 0 ? (
          <div className="text-center py-12 px-4 border border-dashed border-[#1f242d] rounded-xl my-4">
            <MessageSquare className="w-10 h-10 text-gray-400 mx-auto mb-2 opacity-50" />
            <p className="text-sm font-mono-tech text-gray-400">Nenhuma resposta encontrada.</p>
            <button
              onClick={onAddMessageClick}
              className="mt-3 text-xs font-mono-tech text-[#00f2ff] hover:underline"
            >
              + Criar nova mensagem rápida
            </button>
          </div>
        ) : (
          filteredMessages.map((msg) => {
            const isPink = msg.accentColor === 'pink';
            const accentClass = isPink
              ? 'border-l-4 border-l-[#ff506e] shadow-[inset_4px_0_10px_-2px_rgba(255,80,110,0.3)]'
              : 'border-l-4 border-l-[#00f2ff] shadow-[inset_4px_0_10px_-2px_rgba(0,242,255,0.3)]';

            const buttonClass = isPink
              ? 'bg-[#ff506e] hover:bg-[#ff758c] text-white glow-pink'
              : 'bg-[#00f2ff] hover:bg-[#74f5ff] text-black glow-cyan-sm';

            return (
              <div
                key={msg.id}
                className={`bg-[#121318] border border-[#1e222d] rounded-lg p-3.5 transition-all hover:border-gray-700 relative group ${accentClass}`}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-sm text-white tracking-wide uppercase">
                      {msg.title}
                    </h3>
                  </div>
                  
                  {/* Category Tag */}
                  <span className="text-[10px] font-mono-tech bg-[#1a1c24] text-gray-300 border border-[#2a2f3d] px-2 py-0.5 rounded uppercase">
                    {msg.categoryTag}
                  </span>
                </div>

                {/* Message Content */}
                <p className="text-xs text-gray-300 leading-relaxed font-sans font-normal mb-3 whitespace-pre-line">
                  {msg.content}
                </p>

                {/* Actions Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-[#1a1d26]">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onEditMessage(msg)}
                      className="p-1 text-gray-400 hover:text-[#00f2ff] transition-colors"
                      title="Editar mensagem"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteMessage(msg.id)}
                      className="p-1 text-gray-400 hover:text-red-400 transition-colors"
                      title="Excluir mensagem"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[10px] font-mono-tech text-gray-400 ml-1">
                      Enviado {msg.sentCount}x
                    </span>
                  </div>

                  {/* Send / Copy Action Button */}
                  <button
                    onClick={(e) => handleCopy(msg, e)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-extrabold font-mono-tech tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${buttonClass}`}
                  >
                    {copiedId === msg.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>COPIADO</span>
                      </>
                    ) : (
                      <>
                        <span>ENVIAR</span>
                        <Send className="w-3 h-3 fill-current" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Floating Action Button (Cyan Glow Add Button) */}
      <button
        onClick={onAddMessageClick}
        className="absolute bottom-16 right-4 w-12 h-12 rounded-xl bg-[#00f2ff] hover:bg-[#74f5ff] text-black flex items-center justify-center glow-cyan transition-all transform hover:scale-105 active:scale-95 z-30 cursor-pointer"
        title="Adicionar Nova Resposta"
      >
        <Plus className="w-7 h-7 stroke-[3]" />
      </button>

    </div>
  );
};
