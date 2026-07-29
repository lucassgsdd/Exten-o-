import React, { useRef } from 'react';
import { Shield, Fingerprint, Key, Terminal, ChevronRight, Copy, Check, Upload, Camera, RefreshCw, Instagram } from 'lucide-react';
import { AppConfig } from '../types';
import { CyberAvatar } from './CyberAvatar';
import { DEFAULT_AVATAR_URL } from '../data/initialData';

interface SecurityGateScreenProps {
  config: AppConfig;
  onEnter: () => void;
  onOpenImageModal: () => void;
  onUpdateAvatarUrl?: (newUrl: string) => void;
}

export const SecurityGateScreen: React.FC<SecurityGateScreenProps> = ({
  config,
  onEnter,
  onOpenImageModal,
  onUpdateAvatarUrl
}) => {
  const [copiedLink, setCopiedLink] = React.useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCopyDirectImageTag = (e: React.MouseEvent) => {
    e.stopPropagation();
    const tag = `<img src="${config.avatarUrl}" alt="MANYFEST HOT Cyberpunk Avatar" referrerPolicy="no-referrer" />`;
    navigator.clipboard.writeText(tag);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onUpdateAvatarUrl) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onUpdateAvatarUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const isCustomPhoto = config.avatarUrl !== DEFAULT_AVATAR_URL;

  return (
    <div className="min-h-full flex flex-col justify-between items-center p-6 bg-cyber-radial bg-cyber-grid text-white font-rajdhani relative overflow-y-auto select-none">
      
      {/* Hidden File Input for uploading custom photo */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept="image/*"
        className="hidden"
      />

      {/* Top HUD Header Info */}
      <div className="w-full flex items-center justify-between border-b border-[#1f2937]/50 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-lg tracking-wider italic text-white">MANYFEST HOT</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono-tech text-[#00f2ff] bg-[#00f2ff]/10 px-2.5 py-1 rounded border border-[#00f2ff]/30 glow-cyan-sm">
          <Shield className="w-3.5 h-3.5" />
          <span>PRIVACY PROTECTION</span>
        </div>
      </div>

      {/* Main Hexagonal HUD Section */}
      <div className="flex-1 flex flex-col items-center justify-center my-auto w-full max-w-sm">
        
        <div className="relative group my-2">
          
          {/* Cyber Avatar Hexagon Outer Glow Frame */}
          <div className="w-56 h-60 p-1 relative flex items-center justify-center">
            {/* Hexagon Neon Glow Background */}
            <div 
              className="absolute inset-0 clip-hexagon bg-gradient-to-tr from-[#00f2ff]/40 via-[#00f2ff] to-[#ff506e]/40 p-1 shadow-[0_0_35px_rgba(0,242,255,0.45)] animate-pulse" 
              style={{ animationDuration: '3s' }}
            />
            
            {/* Hexagon Cyberpunk Avatar Container (Clickable to change photo) */}
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-[218px] h-[234px] clip-hexagon bg-[#0d0d12] relative flex items-center justify-center overflow-hidden cursor-pointer group/hex"
              title="Clique para carregar/personalizar sua foto do dispositivo"
            >
              <CyberAvatar avatarUrl={config.avatarUrl} />
              
              {/* Overlay on hover to trigger photo upload */}
              <div className="absolute inset-0 bg-[#090b10]/75 opacity-0 group-hover/hex:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 text-center gap-1 z-20">
                <Camera className="w-8 h-8 text-[#00f2ff] animate-bounce" />
                <span className="text-xs font-bold font-mono-tech text-white uppercase tracking-wider">
                  TROCAR MINHA FOTO
                </span>
                <span className="text-[10px] font-mono-tech text-[#00f2ff]">
                  Clique para selecionar foto
                </span>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-transparent to-transparent opacity-50 pointer-events-none" />
            </div>
          </div>

          {/* ID Badge Overlay (Top Right) */}
          <div className="absolute top-2 -right-3 bg-[#0e1217]/90 border border-[#00f2ff]/50 px-2.5 py-1 rounded text-[11px] font-mono-tech text-[#00f2ff] glow-cyan-sm flex items-center gap-1 z-10">
            <span className="text-gray-400">ID:</span>
            <span className="font-bold">{config.userId}</span>
          </div>

          {/* Status Badge Overlay (Middle Left) */}
          <div className="absolute top-28 -left-6 bg-[#0e1217]/90 border border-[#ff506e]/50 px-2.5 py-1 rounded text-[10px] font-mono-tech text-[#ff506e] glow-pink flex items-center gap-1.5 z-10">
            <span className="w-2 h-2 rounded-full bg-[#ff506e] animate-ping" />
            <span>STATUS: {config.status}</span>
          </div>

          {/* Direct Image Link Quick Action */}
          <button
            onClick={handleCopyDirectImageTag}
            className="absolute bottom-2 right-4 bg-[#090b10]/95 hover:bg-[#00f2ff] hover:text-black text-[#00f2ff] border border-[#00f2ff]/60 px-2.5 py-1 rounded text-[10px] font-mono-tech transition-all flex items-center gap-1 z-10 shadow-lg opacity-90 group-hover:opacity-100"
            title="Copiar Link Direto HTML da Imagem"
          >
            {copiedLink ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{copiedLink ? "Copiado!" : "HTML Img Link"}</span>
          </button>
        </div>

        {/* Action Controls: Upload & Reset Photo */}
        <div className="flex items-center gap-2 my-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-3.5 py-1.5 bg-[#141722] hover:bg-[#1e2436] border border-[#00f2ff]/40 rounded-lg text-xs font-mono-tech text-[#00f2ff] flex items-center gap-1.5 transition-all glow-cyan-sm"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Enviar Minha Foto (Arquivo)</span>
          </button>

          {isCustomPhoto && (
            <button
              onClick={() => onUpdateAvatarUrl && onUpdateAvatarUrl(DEFAULT_AVATAR_URL)}
              className="px-2.5 py-1.5 bg-[#ff506e]/10 hover:bg-[#ff506e]/20 border border-[#ff506e]/40 rounded-lg text-[11px] font-mono-tech text-[#ff506e] flex items-center gap-1 transition-all"
              title="Restaurar avatar Cyberpunk Padrão"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Restaurar Padrão</span>
            </button>
          )}
        </div>

        {/* Title & Author */}
        <div className="text-center mt-2 mb-5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-widest text-white italic drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            MANYFEST HOT
          </h1>
          <p className="text-xs sm:text-sm font-mono-tech text-gray-400 tracking-wider mt-1 flex items-center justify-center gap-1.5 flex-wrap">
            <span>DESENVOLVIDO POR</span>
            <a
              href="https://www.instagram.com/lucas_do_hot/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00f2ff] hover:text-white underline underline-offset-4 font-bold transition-all inline-flex items-center gap-1 hover:scale-105 transform glow-cyan-sm px-1.5 py-0.5 rounded bg-[#00f2ff]/10 border border-[#00f2ff]/30 cursor-pointer"
              title="Abrir perfil no Instagram @lucas_do_hot"
            >
              <Instagram className="w-3.5 h-3.5 text-[#00f2ff]" />
              <span>{config.developerHandle}</span>
            </a>
          </p>
        </div>

        {/* Main Glowing Action Button */}
        <button
          onClick={onEnter}
          className="w-full bg-[#00f2ff] hover:bg-[#74f5ff] text-black font-extrabold text-lg py-3.5 px-6 rounded-xl tracking-wider transition-all transform active:scale-98 glow-cyan flex items-center justify-center gap-2 group cursor-pointer mb-5"
        >
          <span>ENTRAR</span>
          <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform stroke-[3]" />
        </button>

        {/* Secure Access Divider */}
        <div className="w-full flex items-center justify-center gap-3 my-1">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-gray-700" />
          <span className="text-[11px] font-mono-tech text-gray-400 tracking-widest uppercase italic">SECURE ACCESS</span>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-gray-700" />
        </div>

        {/* Encryption Icons */}
        <div className="flex items-center justify-center space-x-6 text-gray-400 my-2">
          <Fingerprint className="w-5 h-5 hover:text-[#00f2ff] transition-colors" />
          <Key className="w-5 h-5 hover:text-[#00f2ff] transition-colors" />
          <Terminal className="w-5 h-5 hover:text-[#00f2ff] transition-colors" />
        </div>

        {/* Direct Link Banner */}
        <div className="mt-1 text-center">
          <button
            onClick={onOpenImageModal}
            className="text-[11px] font-mono-tech text-[#00f2ff]/80 hover:text-[#00f2ff] underline underline-offset-4 transition-colors"
          >
            🖼️ Ver / Alterar Links Diretos das Imagens HTML
          </button>
        </div>

      </div>

      {/* Footer Text */}
      <footer className="w-full text-center text-[10px] font-mono-tech text-gray-400 tracking-widest pt-3 border-t border-[#1f2937]/40 uppercase">
        ENCRYPTED END-TO-END CONNECTION
      </footer>

    </div>
  );
};

