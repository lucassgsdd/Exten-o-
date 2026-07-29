import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SecurityGateScreen } from './components/SecurityGateScreen';
import { MessagesScreen } from './components/MessagesScreen';
import { AudioScreen } from './components/AudioScreen';
import { ConfigScreen } from './components/ConfigScreen';
import { BottomNav } from './components/BottomNav';
import { AddMessageModal } from './components/AddMessageModal';
import { ImageLinksModal } from './components/ImageLinksModal';
import { ScreenTab, QuickMessage, AudioItem, AppConfig, ToastNotification } from './types';
import { INITIAL_CONFIG, INITIAL_MESSAGES, INITIAL_AUDIOS } from './data/initialData';
import { Check, Sparkles } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<ScreenTab>('gate');
  const [isCompactMode, setIsCompactMode] = useState<boolean>(true);

  // Load state from localStorage or initial defaults
  const [config, setConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem('manyfest_config');
    return saved ? JSON.parse(saved) : INITIAL_CONFIG;
  });

  const [messages, setMessages] = useState<QuickMessage[]>(() => {
    const saved = localStorage.getItem('manyfest_messages');
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  const [audios, setAudios] = useState<AudioItem[]>(() => {
    const saved = localStorage.getItem('manyfest_audios');
    return saved ? JSON.parse(saved) : INITIAL_AUDIOS;
  });

  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [isAddMessageOpen, setIsAddMessageOpen] = useState(false);
  const [editingMessage, setEditingMessage] = useState<QuickMessage | null>(null);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('manyfest_config', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem('manyfest_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('manyfest_audios', JSON.stringify(audios));
  }, [audios]);

  // Toast Helper
  const addToast = (message: string, type: 'success' | 'info' | 'pink' = 'success') => {
    const newToast: ToastNotification = {
      id: `toast-${Date.now()}`,
      message,
      type
    };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 2500);
  };

  // Keyboard Shortcuts (ALT+Q, CTRL+SPACE, ESC)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'q' || e.key === 'Q')) {
        e.preventDefault();
        setCurrentTab('messages');
        addToast('Shortcut Activated: Menu Rápido de Mensagens', 'info');
      } else if (e.ctrlKey && e.code === 'Space') {
        e.preventDefault();
        setCurrentTab((prev) => (prev === 'messages' ? 'audios' : prev === 'audios' ? 'config' : 'messages'));
        addToast('Shortcut Activated: Próxima Aba', 'info');
      } else if (e.key === 'Escape') {
        setIsAddMessageOpen(false);
        setEditingMessage(null);
        setIsImageModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handlers
  const handleSendMessage = (msg: QuickMessage) => {
    setConfig((prev) => ({
      ...prev,
      messagesSentCount: prev.messagesSentCount + 1
    }));
    setMessages((prev) =>
      prev.map((m) => (m.id === msg.id ? { ...m, sentCount: m.sentCount + 1 } : m))
    );
    addToast(`Copiado e enviado: "${msg.title}"`, msg.accentColor === 'pink' ? 'pink' : 'success');
  };

  const handleSendAudio = (audio: AudioItem) => {
    setConfig((prev) => ({
      ...prev,
      messagesSentCount: prev.messagesSentCount + 1
    }));
    setAudios((prev) =>
      prev.map((a) => (a.id === audio.id ? { ...a, sentCount: a.sentCount + 1 } : a))
    );
    addToast(`Áudio enviado: "${audio.title}" (${audio.duration})`, 'success');
  };

  const handleSaveMessage = (data: Omit<QuickMessage, 'id' | 'sentCount'> & { id?: string }) => {
    if (data.id) {
      setMessages((prev) =>
        prev.map((m) => (m.id === data.id ? { ...m, ...data } : m))
      );
      addToast('Mensagem atualizada com sucesso!');
    } else {
      const newMsg: QuickMessage = {
        ...data,
        id: `msg-${Date.now()}`,
        sentCount: 0
      };
      setMessages((prev) => [newMsg, ...prev]);
      addToast('Nova mensagem criada!');
    }
  };

  const handleDeleteMessage = (id: string) => {
    if (confirm('Deseja excluir esta mensagem resposta?')) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
      addToast('Mensagem removida.', 'pink');
    }
  };

  const handleAddAudio = (newAudio: AudioItem) => {
    setAudios((prev) => [newAudio, ...prev]);
    addToast(`Novo áudio importado: "${newAudio.title}"`);
  };

  const handleDeleteAudio = (id: string) => {
    if (confirm('Deseja excluir este arquivo de áudio?')) {
      setAudios((prev) => prev.filter((a) => a.id !== id));
      addToast('Áudio removido.', 'pink');
    }
  };

  const handleResetTutorial = () => {
    setCurrentTab('gate');
    addToast('Tutorial reiniciado. Bem-vindo ao MANYFEST HOT!', 'info');
  };

  const handleClearCache = () => {
    if (confirm('ATENÇÃO: Isso irá restaurar todas as mensagens e configurações de fábrica. Continuar?')) {
      localStorage.clear();
      setConfig(INITIAL_CONFIG);
      setMessages(INITIAL_MESSAGES);
      setAudios(INITIAL_AUDIOS);
      addToast('Cache limpo. Configurações restauradas.', 'pink');
    }
  };

  const handleImportData = (data: { messages?: QuickMessage[]; audios?: AudioItem[]; config?: AppConfig }) => {
    if (data.config) setConfig((prev) => ({ ...prev, ...data.config }));
    if (data.messages) setMessages(data.messages);
    if (data.audios) setAudios(data.audios);
    addToast('Dados e backup importados com sucesso!');
  };

  return (
    <div className="min-h-screen bg-[#070709] text-white flex flex-col items-center justify-center p-0 sm:p-4 font-sans selection:bg-[#00f2ff]/30 selection:text-[#00f2ff]">
      
      {/* Phone extension frame container or full screen wrapper */}
      <div
        className={`w-full flex flex-col bg-[#0a0a0d] border border-[#1f242d] overflow-hidden transition-all duration-300 relative ${
          isCompactMode
            ? 'max-w-[420px] h-[850px] max-h-[96vh] sm:rounded-3xl shadow-[0_0_50px_rgba(0,242,255,0.15)] ring-1 ring-[#00f2ff]/30'
            : 'max-w-4xl h-[90vh] rounded-2xl shadow-2xl'
        }`}
      >
        {/* Top Header */}
        <Header
          currentTab={currentTab}
          onNavigate={(tab) => setCurrentTab(tab)}
          isCompactMode={isCompactMode}
          onToggleCompactMode={() => setIsCompactMode((prev) => !prev)}
          onOpenImageLinksModal={() => setIsImageModalOpen(true)}
        />

        {/* Dynamic Body Content */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {currentTab === 'gate' && (
            <SecurityGateScreen
              config={config}
              onEnter={() => setCurrentTab('messages')}
              onOpenImageModal={() => setIsImageModalOpen(true)}
              onUpdateAvatarUrl={(newUrl) => {
                setConfig((prev) => ({ ...prev, avatarUrl: newUrl }));
                addToast('Foto do avatar personalizada com sucesso!');
              }}
            />
          )}

          {currentTab === 'messages' && (
            <MessagesScreen
              messages={messages}
              onSendMessage={handleSendMessage}
              onAddMessageClick={() => {
                setEditingMessage(null);
                setIsAddMessageOpen(true);
              }}
              onEditMessage={(msg) => {
                setEditingMessage(msg);
                setIsAddMessageOpen(true);
              }}
              onDeleteMessage={handleDeleteMessage}
            />
          )}

          {currentTab === 'audios' && (
            <AudioScreen
              audios={audios}
              onAddAudio={handleAddAudio}
              onEditAudio={(audio) => {
                const newTitle = prompt('Novo título do áudio:', audio.title);
                if (newTitle && newTitle.trim()) {
                  setAudios((prev) =>
                    prev.map((a) => (a.id === audio.id ? { ...a, title: newTitle.trim() } : a))
                  );
                }
              }}
              onDeleteAudio={handleDeleteAudio}
              onSendAudio={handleSendAudio}
            />
          )}

          {currentTab === 'config' && (
            <ConfigScreen
              config={config}
              onUpdateConfig={(updated) => setConfig((prev) => ({ ...prev, ...updated }))}
              messages={messages}
              audios={audios}
              onImportData={handleImportData}
              onResetTutorial={handleResetTutorial}
              onClearCache={handleClearCache}
              onOpenImageModal={() => setIsImageModalOpen(true)}
            />
          )}
        </main>

        {/* Bottom Navigation */}
        <BottomNav
          currentTab={currentTab}
          onNavigate={(tab) => setCurrentTab(tab)}
        />

        {/* Floating Toast Notifications */}
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 pointer-events-none w-11/12 max-w-xs">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`p-2.5 rounded-xl font-mono-tech text-xs border shadow-lg flex items-center gap-2 animate-bounce ${
                toast.type === 'pink'
                  ? 'bg-[#1a0c10] border-[#ff506e] text-[#ff506e]'
                  : toast.type === 'info'
                  ? 'bg-[#0d1620] border-[#00f2ff] text-[#00f2ff]'
                  : 'bg-[#0a1813] border-emerald-500 text-emerald-400'
              }`}
            >
              {toast.type === 'pink' ? (
                <Sparkles className="w-4 h-4 shrink-0" />
              ) : (
                <Check className="w-4 h-4 shrink-0" />
              )}
              <span className="truncate">{toast.message}</span>
            </div>
          ))}
        </div>

      </div>

      {/* Add / Edit Message Modal */}
      <AddMessageModal
        isOpen={isAddMessageOpen}
        onClose={() => setIsAddMessageOpen(false)}
        onSave={handleSaveMessage}
        editingMessage={editingMessage}
      />

      {/* Direct Image Links Modal */}
      <ImageLinksModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        config={config}
        onUpdateAvatarUrl={(newUrl) => setConfig((prev) => ({ ...prev, avatarUrl: newUrl }))}
      />

    </div>
  );
}
