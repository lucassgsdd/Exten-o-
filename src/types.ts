export type ScreenTab = 'gate' | 'messages' | 'audios' | 'config';

export type MessageCategory = 'SAUDAÇÃO' | 'VENDA' | 'UPSELL' | 'SUPORTE';

export interface QuickMessage {
  id: string;
  title: string;
  category: MessageCategory;
  categoryTag: string; // e.g. '#SAUDACAO', '#VENDAS'
  content: string;
  accentColor: 'cyan' | 'pink' | 'purple' | 'amber';
  sentCount: number;
}

export interface AudioItem {
  id: string;
  title: string;
  duration: string;
  fileSize?: string;
  url?: string;
  audioBlob?: Blob;
  sentCount: number;
}

export interface AppConfig {
  messagesSentCount: number;
  developerHandle: string;
  userId: string;
  status: 'ACTIVE' | 'ENCRYPTED' | 'MAINTENANCE';
  avatarUrl: string;
  bgImageUrl?: string;
  shortcutsEnabled: boolean;
  soundEffectsEnabled: boolean;
}

export interface ToastNotification {
  id: string;
  message: string;
  type: 'success' | 'info' | 'pink';
}
