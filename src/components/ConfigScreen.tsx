import React, { useRef } from 'react';
import { Download, Upload, Keyboard, RefreshCw, Trash2, Image as ImageIcon, Copy, Check } from 'lucide-react';
import { AppConfig, QuickMessage, AudioItem } from '../types';

interface ConfigScreenProps {
  config: AppConfig;
  onUpdateConfig: (updated: Partial<AppConfig>) => void;
  messages: QuickMessage[];
  audios: AudioItem[];
  onImportData: (data: { messages?: QuickMessage[]; audios?: AudioItem[]; config?: AppConfig }) => void;
  onResetTutorial: () => void;
  onClearCache: () => void;
  onOpenImageModal: () => void;
}

export const ConfigScreen: React.FC<ConfigScreenProps> = ({
  config,
  onUpdateConfig,
  messages,
  audios,
  onImportData,
  onResetTutorial,
  onClearCache,
  onOpenImageModal
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [copiedLink, setCopiedLink] = React.useState(false);

  // Format operations count formatted like in screenshot "42.891"
  const formattedSentCount = new Intl.NumberFormat('pt-BR').format(config.messagesSentCount);

  const handleExportJSON = () => {
    const backupData = {
      config,
      messages,
      audios,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `manyfest_hot_backup_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        onImportData(parsed);
      } catch (err) {
        alert('Arquivo JSON inválido.');
      }
    };
    reader.readAsText(file);
  };

  const handleCopyImgTag = () => {
    const imgHtml = `<img src="${config.avatarUrl}" alt="MANYFEST HOT Avatar" referrerPolicy="no-referrer" />`;
    navigator.clipboard.writeText(imgHtml);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0a0a0d] text-white font-rajdhani relative overflow-y-auto select-none p-4 space-y-4 pb-20">
      
      {/* Contador de Operações (Matches Screenshot 5 top box) */}
      <div className="bg-[#121318] border border-[#1f242d] border-l-4 border-l-[#00f2ff] rounded-xl p-4 shadow-[inset_4px_0_10px_-2px_rgba(0,242,255,0.3)]">
        <h2 className="text-[11px] font-mono-tech uppercase tracking-widest text-gray-400">
          CONTADOR DE OPERAÇÕES
        </h2>
        
        <div className="mt-2 flex items-baseline space-x-2">
          <span className="text-3xl font-extrabold text-[#00f2ff] tracking-tight font-mono-tech">
            {formattedSentCount}
          </span>
          <span className="text-xs font-mono-tech uppercase tracking-wider text-gray-400">
            MENSAGENS ENVIADAS
          </span>
        </div>

        <div className="w-full bg-[#1b1f2b] h-1.5 rounded-full overflow-hidden mt-3">
          <div className="h-full bg-[#00f2ff] w-4/5 glow-cyan-sm" />
        </div>
      </div>

      {/* Persistência & Dados */}
      <div>
        <h2 className="text-xs font-mono-tech uppercase tracking-widest text-gray-400 mb-2 flex items-center gap-1.5">
          <span>📁 PERSISTÊNCIA & DADOS</span>
        </h2>
        
        <div className="bg-[#121318] border border-[#1f242d] rounded-xl p-3 space-y-2">
          
          <button
            onClick={handleExportJSON}
            className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-[#181a22] transition-colors text-left group border border-transparent hover:border-[#1f242d]"
          >
            <div>
              <p className="font-bold text-sm text-white group-hover:text-[#00f2ff] transition-colors">
                Exportar Configurações
              </p>
              <p className="text-[11px] font-mono-tech text-gray-400">
                Baixar backup em formato .json
              </p>
            </div>
            <div className="p-2 bg-[#1a1d28] rounded-lg text-[#00f2ff] group-hover:bg-[#00f2ff] group-hover:text-black transition-all">
              <Download className="w-4 h-4" />
            </div>
          </button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileImport}
            accept=".json"
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-[#181a22] transition-colors text-left group border border-transparent hover:border-[#1f242d]"
          >
            <div>
              <p className="font-bold text-sm text-white group-hover:text-[#00f2ff] transition-colors">
                Importar Configurações
              </p>
              <p className="text-[11px] font-mono-tech text-gray-400">
                Carregar definições de arquivo
              </p>
            </div>
            <div className="p-2 bg-[#1a1d28] rounded-lg text-[#00f2ff] group-hover:bg-[#00f2ff] group-hover:text-black transition-all">
              <Upload className="w-4 h-4" />
            </div>
          </button>

        </div>
      </div>

      {/* Atalhos de Teclado */}
      <div>
        <h2 className="text-xs font-mono-tech uppercase tracking-widest text-gray-400 mb-2 flex items-center gap-1.5">
          <Keyboard className="w-3.5 h-3.5 text-[#00f2ff]" />
          <span>ATALHOS DE TECLADO</span>
        </h2>

        <div className="bg-[#121318] border border-[#1f242d] rounded-xl p-3 space-y-3">
          
          <div className="flex items-center justify-between py-1 border-b border-[#1a1d26]">
            <span className="font-bold text-sm text-gray-300">Abrir Menu Rápido</span>
            <kbd className="px-2.5 py-1 bg-[#171922] border border-[#00f2ff]/40 rounded text-xs font-mono-tech text-[#00f2ff]">
              ALT + Q
            </kbd>
          </div>

          <div className="flex items-center justify-between py-1 border-b border-[#1a1d26]">
            <span className="font-bold text-sm text-gray-300">Próxima Sugestão</span>
            <kbd className="px-2.5 py-1 bg-[#171922] border border-[#00f2ff]/40 rounded text-xs font-mono-tech text-[#00f2ff]">
              CTRL + SPACE
            </kbd>
          </div>

          <div className="flex items-center justify-between py-1">
            <span className="font-bold text-sm text-gray-300">Limpar Campo</span>
            <kbd className="px-2.5 py-1 bg-[#171922] border border-[#00f2ff]/40 rounded text-xs font-mono-tech text-[#00f2ff]">
              ESC
            </kbd>
          </div>

        </div>
      </div>

      {/* Ferramentas do Sistema */}
      <div>
        <h2 className="text-xs font-mono-tech uppercase tracking-widest text-gray-400 mb-2">
          ⚙️ FERRAMENTAS DO SISTEMA
        </h2>

        <div className="bg-[#121318] border border-[#1f242d] rounded-xl p-3 space-y-2">
          
          <div className="flex items-center justify-between p-2 rounded-lg">
            <div>
              <p className="font-bold text-sm text-white">Reset de Tutorial</p>
              <p className="text-[11px] font-mono-tech text-gray-400">
                Exibir dicas de boas-vindas novamente
              </p>
            </div>
            <button
              onClick={onResetTutorial}
              className="px-3 py-1 bg-[#171922] hover:bg-[#202432] border border-gray-600 rounded text-xs font-mono-tech text-white uppercase transition-colors"
            >
              RESET
            </button>
          </div>

          <div className="flex items-center justify-between p-2 rounded-lg">
            <div>
              <p className="font-bold text-sm text-[#ff506e]">Limpar Cache de Mensagens</p>
              <p className="text-[11px] font-mono-tech text-gray-400">
                Ação irreversível
              </p>
            </div>
            <button
              onClick={onClearCache}
              className="p-2 bg-[#ff506e]/10 hover:bg-[#ff506e]/20 border border-[#ff506e]/40 rounded text-[#ff506e] transition-colors"
              title="Limpar Cache"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Direct Image Links Tool (User Request Highlight) */}
      <div>
        <h2 className="text-xs font-mono-tech uppercase tracking-widest text-[#00f2ff] mb-2 flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5" />
          <span>LINK DIRETO DE IMAGENS DO HTML</span>
        </h2>

        <div className="bg-[#121318] border border-[#00f2ff]/30 rounded-xl p-3 space-y-2 glow-cyan-sm">
          <p className="text-xs font-sans text-gray-300">
            Copie a tag HTML com o link direto da imagem do avatar para colar no seu site ou aplicativo:
          </p>

          <div className="bg-[#090b10] p-2.5 rounded-lg border border-[#1e2330] flex items-center justify-between gap-2">
            <code className="text-[11px] font-mono-tech text-[#00f2ff] truncate">
              {`<img src="${config.avatarUrl}" ... />`}
            </code>
            <button
              onClick={handleCopyImgTag}
              className="px-2.5 py-1 bg-[#00f2ff] text-black hover:bg-[#74f5ff] rounded text-[11px] font-bold font-mono-tech shrink-0 flex items-center gap-1"
            >
              {copiedLink ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copiedLink ? "Copiado!" : "Copiar Tag"}</span>
            </button>
          </div>

          <button
            onClick={onOpenImageModal}
            className="w-full text-center text-xs font-mono-tech text-[#00f2ff] hover:underline pt-1"
          >
            ⚙️ Gerenciar & Alterar URLs das Imagens
          </button>
        </div>
      </div>

    </div>
  );
};
