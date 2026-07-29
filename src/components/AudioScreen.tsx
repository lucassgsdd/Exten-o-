import React, { useState, useRef } from 'react';
import { Mic, Upload, Play, Pause, Trash2, Edit2, Send, Check } from 'lucide-react';
import { AudioItem } from '../types';

interface AudioScreenProps {
  audios: AudioItem[];
  onAddAudio: (audio: AudioItem) => void;
  onEditAudio: (audio: AudioItem) => void;
  onDeleteAudio: (id: string) => void;
  onSendAudio: (audio: AudioItem) => void;
}

export const AudioScreen: React.FC<AudioScreenProps> = ({
  audios,
  onAddAudio,
  onEditAudio,
  onDeleteAudio,
  onSendAudio
}) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [sentAudioId, setSentAudioId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const togglePlayAudio = (id: string) => {
    if (playingId === id) {
      setPlayingId(null);
    } else {
      setPlayingId(id);
    }
  };

  const handleFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const newAudio: AudioItem = {
      id: `aud-${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, ""),
      duration: '0:30',
      fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      sentCount: 0,
      url: URL.createObjectURL(file)
    };
    onAddAudio(newAudio);
  };

  const handleSend = (audio: AudioItem, e: React.MouseEvent) => {
    e.stopPropagation();
    onSendAudio(audio);
    setSentAudioId(audio.id);
    setTimeout(() => setSentAudioId(null), 1500);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0a0a0d] text-white font-rajdhani relative overflow-y-auto select-none p-4 space-y-4 pb-20">
      
      {/* Upload Drag & Drop Zone */}
      <div>
        <h2 className="text-xs font-mono-tech uppercase tracking-widest text-gray-400 mb-2">
          IMPORTAR COMANDOS
        </h2>
        
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            handleFileUpload(e.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
            dragOver
              ? 'border-[#00f2ff] bg-[#00f2ff]/10 glow-cyan'
              : 'border-[#252a36] bg-[#121318] hover:border-[#00f2ff]/50 hover:bg-[#151720]'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => handleFileUpload(e.target.files)}
            accept="audio/*"
            className="hidden"
          />
          <div className="w-12 h-12 rounded-xl bg-[#00f2ff]/10 border border-[#00f2ff]/30 flex items-center justify-center text-[#00f2ff] mb-3 glow-cyan-sm">
            <Upload className="w-6 h-6" />
          </div>
          <p className="font-bold text-base text-white">Arraste seu áudio aqui</p>
          <p className="text-[11px] font-mono-tech text-gray-400 mt-1 uppercase tracking-wider">
            MP3, WAV OU OGG (MAX 5MB)
          </p>
        </div>
      </div>

      {/* Audio Library List */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-mono-tech uppercase tracking-widest text-gray-400">
            BIBLIOTECA DE ÁUDIOS
          </h2>
          <span className="text-xs font-mono-tech text-gray-400">
            {audios.length.toString().padStart(2, '0')} Arquivos
          </span>
        </div>

        <div className="space-y-3">
          {audios.map((audio) => {
            const isPlaying = playingId === audio.id;
            const isSent = sentAudioId === audio.id;

            return (
              <div
                key={audio.id}
                className={`bg-[#121318] border rounded-xl p-3.5 transition-all relative ${
                  isPlaying 
                    ? 'border-[#00f2ff] glow-cyan-sm bg-[#141722]' 
                    : 'border-[#1f242d] hover:border-gray-700'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  
                  {/* Left Mic Icon Box */}
                  <button
                    onClick={() => togglePlayAudio(audio.id)}
                    className={`w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 transition-all ${
                      isPlaying
                        ? 'bg-[#00f2ff] text-black border-[#00f2ff] glow-cyan'
                        : 'bg-[#171a23] border-[#00f2ff]/40 text-[#00f2ff] hover:border-[#00f2ff]'
                    }`}
                  >
                    {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Mic className="w-5 h-5" />}
                  </button>

                  {/* Audio Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm text-white truncate">{audio.title}</h3>
                      <span className="text-[11px] font-mono-tech text-[#00f2ff] ml-2">
                        {audio.duration}
                      </span>
                    </div>

                    {/* Waveform / Visual Bar */}
                    <div className="w-full bg-[#1b1f2b] h-1.5 rounded-full overflow-hidden my-2">
                      <div 
                        className={`h-full bg-[#00f2ff] transition-all duration-300 ${
                          isPlaying ? 'w-2/3 animate-pulse' : 'w-1/4 opacity-50'
                        }`} 
                      />
                    </div>

                    {/* Sub Actions */}
                    <div className="flex items-center space-x-3 text-[11px] font-mono-tech text-gray-400">
                      <button
                        onClick={() => onEditAudio(audio)}
                        className="hover:text-[#00f2ff] flex items-center gap-1 transition-colors uppercase"
                      >
                        <Edit2 className="w-3 h-3" /> EDITAR
                      </button>
                      <button
                        onClick={() => onDeleteAudio(audio.id)}
                        className="hover:text-red-400 flex items-center gap-1 transition-colors uppercase"
                      >
                        <Trash2 className="w-3 h-3" /> EXCLUIR
                      </button>
                    </div>
                  </div>

                  {/* Send Action Button */}
                  <button
                    onClick={(e) => handleSend(audio, e)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                      isSent
                        ? 'bg-emerald-500 text-black font-bold'
                        : 'bg-[#00f2ff] hover:bg-[#74f5ff] text-black glow-cyan-sm active:scale-95'
                    }`}
                    title="Enviar Áudio"
                  >
                    {isSent ? <Check className="w-5 h-5" /> : <Send className="w-5 h-5 fill-current" />}
                  </button>

                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
