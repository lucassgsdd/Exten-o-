import { QuickMessage, AudioItem, AppConfig } from '../types';

// Default Cyberpunk Avatar Direct Image Link
export const DEFAULT_AVATAR_URL = 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80';
export const DEFAULT_HERO_BG_URL = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80';

export const INITIAL_CONFIG: AppConfig = {
  messagesSentCount: 42891,
  developerHandle: '@LUCAS_DO_HOT',
  userId: '0x8842',
  status: 'ACTIVE',
  avatarUrl: DEFAULT_AVATAR_URL,
  bgImageUrl: DEFAULT_HERO_BG_URL,
  shortcutsEnabled: true,
  soundEffectsEnabled: true,
};

export const INITIAL_MESSAGES: QuickMessage[] = [
  {
    id: 'msg-1',
    title: 'APRESENTAÇÃO INICIAL',
    category: 'SAUDAÇÃO',
    categoryTag: '#SAUDACAO',
    content: 'Olá! Sou o agente digital da Privacy. Como posso transformar sua experiência hoje? Estamos aqui para garantir sua segurança e acesso exclusivo.',
    accentColor: 'cyan',
    sentCount: 14200
  },
  {
    id: 'msg-2',
    title: 'FECHAMENTO ASSINATURA',
    category: 'VENDA',
    categoryTag: '#VENDAS',
    content: 'O acesso VIP está disponível por tempo limitado. Garanta agora seu lugar no ecossistema por apenas R$ 49,90. O link expira em 5 minutos.',
    accentColor: 'pink',
    sentCount: 21850
  },
  {
    id: 'msg-3',
    title: 'BOAS VINDAS PREMIUM',
    category: 'SAUDAÇÃO',
    categoryTag: '#SAUDACAO',
    content: 'Seja bem-vindo ao círculo interno. Seu perfil foi verificado com sucesso. Explore os conteúdos criptografados agora.',
    accentColor: 'cyan',
    sentCount: 6841
  },
  {
    id: 'msg-4',
    title: 'UPSELL COMBO EXCLUSIVO',
    category: 'UPSELL',
    categoryTag: '#UPSELL',
    content: 'Desbloqueie agora a galeria secreta com 50% de desconto no upgrade vitalício. Válido apenas para os próximos 10 minutos.',
    accentColor: 'purple',
    sentCount: 3120
  },
  {
    id: 'msg-5',
    title: 'SUPORTE TÉCNICO E ACESSO',
    category: 'SUPORTE',
    categoryTag: '#SUPORTE',
    content: 'Caso enfrente dificuldades no pagamento via PIX, nosso servidor backup gera o QR Code atualizado imediatamente.',
    accentColor: 'amber',
    sentCount: 980
  }
];

export const INITIAL_AUDIOS: AudioItem[] = [
  {
    id: 'aud-1',
    title: 'Boas Vindas VIP',
    duration: '0:12',
    fileSize: '1.2 MB',
    sentCount: 5200
  },
  {
    id: 'aud-2',
    title: 'Explicação de Preço',
    duration: '0:45',
    fileSize: '3.8 MB',
    sentCount: 12400
  },
  {
    id: 'aud-3',
    title: 'Prova Social 01',
    duration: '0:28',
    fileSize: '2.4 MB',
    sentCount: 8900
  },
  {
    id: 'aud-4',
    title: 'Fechamento de Venda',
    duration: '1:02',
    fileSize: '5.1 MB',
    sentCount: 16391
  }
];
