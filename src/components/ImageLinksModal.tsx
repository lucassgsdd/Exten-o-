import React, { useState } from 'react';
import { X, Copy, Check, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';
import { AppConfig } from '../types';

interface ImageLinksModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: AppConfig;
  onUpdateAvatarUrl: (newUrl: string) => void;
}

export const ImageLinksModal: React.FC<ImageLinksModalProps> = ({
  isOpen,
  onClose,
  config,
  onUpdateAvatarUrl
}) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [customAvatarUrl, setCustomAvatarUrl] = useState(config.avatarUrl);
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!isOpen) return null;

  const sampleImages = [
    {
      label: 'Avatar Cyberpunk VR HUD (Atual)',
      url: config.avatarUrl,
      htmlTag: `<img src="${config.avatarUrl}" alt="Avatar Cyberpunk" referrerPolicy="no-referrer" />`
    },
    {
      label: 'Fundo Neon Cyberpunk City',
      url: config.bgImageUrl || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
      htmlTag: `<img src="${config.bgImageUrl || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80'}" alt="Fundo Cyberpunk" referrerPolicy="no-referrer" />`
    },
    {
      label: 'Ilustração Futurista Alternativa 01',
      url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80',
      htmlTag: `<img src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80" alt="Futurista 01" referrerPolicy="no-referrer" />`
    },
    {
      label: 'Ilustração Neon Sci-Fi 02',
      url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
      htmlTag: `<img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80" alt="Neon Sci-Fi 02" referrerPolicy="no-referrer" />`
    }
  ];

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleSaveAvatar = (e: React.FormEvent) => {
    e.preventDefault();
    if (customAvatarUrl.trim()) {
      onUpdateAvatarUrl(customAvatarUrl.trim());
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 font-rajdhani select-none">
      <div className="w-full max-w-lg bg-[#111319] border border-[#00f2ff]/40 rounded-2xl shadow-[0_0_35px_rgba(0,242,255,0.25)] overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-[#161a24] px-4 py-3 border-b border-[#232938] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-[#00f2ff]" />
            <h2 className="font-bold text-base text-white tracking-wide uppercase">
              LINKS DIRETO DAS IMAGENS DO HTML
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-white rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 overflow-y-auto space-y-4">
          
          <p className="text-xs font-sans text-gray-300">
            Você pode usar os links diretos abaixo para incorporar as imagens do app diretamente no seu código HTML, sites ou extensões:
          </p>

          {/* Edit Avatar URL Live Form */}
          <form onSubmit={handleSaveAvatar} className="bg-[#181b24] p-3 rounded-xl border border-[#262c3d]">
            <label className="block text-xs font-mono-tech text-[#00f2ff] mb-1 uppercase font-bold flex items-center gap-1">
              <LinkIcon className="w-3.5 h-3.5" />
              <span>ALTERAR URL DIRETA DO AVATAR</span>
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={customAvatarUrl}
                onChange={(e) => setCustomAvatarUrl(e.target.value)}
                placeholder="https://sua-imagem.com/avatar.jpg"
                className="flex-1 bg-[#101218] border border-[#2f374a] focus:border-[#00f2ff] rounded-lg px-3 py-1.5 text-xs font-mono-tech text-white outline-none"
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-[#00f2ff] hover:bg-[#74f5ff] text-black font-extrabold text-xs font-mono-tech rounded-lg shrink-0 transition-colors"
              >
                {saveSuccess ? 'Atualizado!' : 'Aplicar'}
              </button>
            </div>
          </form>

          {/* List of Direct HTML Image Links */}
          <div className="space-y-3 pt-2">
            {sampleImages.map((img, idx) => (
              <div key={idx} className="bg-[#151821] border border-[#222736] rounded-xl p-3 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                
                {/* Image Thumbnail */}
                <div className="w-14 h-14 rounded-lg bg-[#0d0e12] overflow-hidden shrink-0 border border-[#00f2ff]/30">
                  <img
                    src={img.url}
                    alt={img.label}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info & Links */}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-xs text-white uppercase">{img.label}</p>
                  
                  {/* HTML Tag Output */}
                  <div className="mt-1 bg-[#0a0b0f] p-1.5 rounded border border-[#1d222e] flex items-center justify-between gap-1">
                    <code className="text-[10px] font-mono-tech text-[#00f2ff] truncate">
                      {img.htmlTag}
                    </code>
                    <button
                      onClick={() => handleCopy(img.htmlTag, idx)}
                      className="p-1 text-gray-400 hover:text-[#00f2ff] shrink-0"
                      title="Copiar HTML Tag"
                    >
                      {copiedIndex === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-[#161a24] px-4 py-2.5 border-t border-[#232938] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#00f2ff] text-black font-extrabold text-xs font-mono-tech rounded-lg hover:bg-[#74f5ff]"
          >
            FECHAR
          </button>
        </div>

      </div>
    </div>
  );
};
