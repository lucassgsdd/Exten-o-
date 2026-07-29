import React, { useState, useEffect } from 'react';
import { X, Send } from 'lucide-react';
import { QuickMessage, MessageCategory } from '../types';

interface AddMessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (message: Omit<QuickMessage, 'id' | 'sentCount'> & { id?: string }) => void;
  editingMessage?: QuickMessage | null;
}

export const AddMessageModal: React.FC<AddMessageModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingMessage
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MessageCategory>('SAUDAÇÃO');
  const [categoryTag, setCategoryTag] = useState('#SAUDACAO');
  const [content, setContent] = useState('');
  const [accentColor, setAccentColor] = useState<'cyan' | 'pink'>('cyan');

  useEffect(() => {
    if (editingMessage) {
      setTitle(editingMessage.title);
      setCategory(editingMessage.category);
      setCategoryTag(editingMessage.categoryTag);
      setContent(editingMessage.content);
      setAccentColor(editingMessage.accentColor === 'pink' ? 'pink' : 'cyan');
    } else {
      setTitle('');
      setCategory('SAUDAÇÃO');
      setCategoryTag('#SAUDACAO');
      setContent('');
      setAccentColor('cyan');
    }
  }, [editingMessage, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSave({
      id: editingMessage?.id,
      title: title.toUpperCase(),
      category,
      categoryTag: categoryTag.toUpperCase().startsWith('#') ? categoryTag.toUpperCase() : `#${categoryTag.toUpperCase()}`,
      content,
      accentColor
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none font-rajdhani">
      <div className="w-full max-w-md bg-[#111319] border border-[#232938] rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.8)] overflow-hidden">
        
        {/* Modal Header */}
        <div className="bg-[#161a24] px-4 py-3 border-b border-[#232938] flex items-center justify-between">
          <h2 className="font-bold text-base text-white tracking-wide uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00f2ff]" />
            {editingMessage ? 'EDITAR RESPOSTA' : 'CRIAR NOVA RESPOSTA'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-white rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          
          <div>
            <label className="block text-xs font-mono-tech text-gray-400 mb-1 uppercase">
              TÍTULO DA MENSAGEM
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: FECHAMENTO ASSINATURA VIP"
              className="w-full bg-[#171a24] border border-[#2b3245] focus:border-[#00f2ff] rounded-lg px-3 py-2 text-xs font-mono-tech text-white outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono-tech text-gray-400 mb-1 uppercase">
                CATEGORIA
              </label>
              <select
                value={category}
                onChange={(e) => {
                  const cat = e.target.value as MessageCategory;
                  setCategory(cat);
                  if (cat === 'SAUDAÇÃO') setCategoryTag('#SAUDACAO');
                  else if (cat === 'VENDA') setCategoryTag('#VENDAS');
                  else if (cat === 'UPSELL') setCategoryTag('#UPSELL');
                  else if (cat === 'SUPORTE') setCategoryTag('#SUPORTE');
                }}
                className="w-full bg-[#171a24] border border-[#2b3245] focus:border-[#00f2ff] rounded-lg px-3 py-2 text-xs font-mono-tech text-white outline-none"
              >
                <option value="SAUDAÇÃO">SAUDAÇÃO</option>
                <option value="VENDA">VENDA</option>
                <option value="UPSELL">UPSELL</option>
                <option value="SUPORTE">SUPORTE</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono-tech text-gray-400 mb-1 uppercase">
                HASHTAG / TAG
              </label>
              <input
                type="text"
                required
                value={categoryTag}
                onChange={(e) => setCategoryTag(e.target.value)}
                placeholder="#SAUDACAO"
                className="w-full bg-[#171a24] border border-[#2b3245] focus:border-[#00f2ff] rounded-lg px-3 py-2 text-xs font-mono-tech text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono-tech text-gray-400 mb-1 uppercase">
              COR DO DESTAQUE LATERAL
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-mono-tech text-gray-300">
                <input
                  type="radio"
                  name="accentColor"
                  checked={accentColor === 'cyan'}
                  onChange={() => setAccentColor('cyan')}
                  className="accent-[#00f2ff]"
                />
                <span className="text-[#00f2ff] font-bold">CYAN (PADRÃO)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-xs font-mono-tech text-gray-300">
                <input
                  type="radio"
                  name="accentColor"
                  checked={accentColor === 'pink'}
                  onChange={() => setAccentColor('pink')}
                  className="accent-[#ff506e]"
                />
                <span className="text-[#ff506e] font-bold">PINK (VIP/PROMO)</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono-tech text-gray-400 mb-1 uppercase">
              CONTEÚDO DA RESPOSTA
            </label>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Digite o texto da resposta rápida..."
              className="w-full bg-[#171a24] border border-[#2b3245] focus:border-[#00f2ff] rounded-lg p-3 text-xs font-sans text-white outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#1a1e28]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#1b1e2a] hover:bg-[#252939] text-gray-300 text-xs font-mono-tech"
            >
              CANCELAR
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#00f2ff] hover:bg-[#74f5ff] text-black font-extrabold text-xs font-mono-tech glow-cyan flex items-center gap-1.5"
            >
              <span>SALVAR</span>
              <Send className="w-3.5 h-3.5 fill-current" />
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
