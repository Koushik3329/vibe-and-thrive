export enum AppMode {
  Vibe = 'Vibe',
  Thrive = 'Thrive',
}

export interface Hobby {
  id: string;
  name: string;
  emoji: string;
}

export interface Skill {
  id: string;
  name: string;
}

export interface PrivacySettings {
  email: boolean;
  phone: boolean;
  age: boolean;
  interests: boolean;
  skills: boolean;
}

export interface User {
  id: string;
  name: string;
  age: number;
  avatarUrl: string;
  bio: string;
  interests: string[]; // Array of hobby IDs
  skills: string[]; // Array of skill IDs
  isMentor: boolean;
  experience?: string;
  availability?: string;
  rating?: number;
  email: string;
  password?: string;
  phone?: string;
  privacySettings: PrivacySettings;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  replyToId?: string;
  isEdited?: boolean;
}

export interface Match {
  id: string;
  userIds: [string, string];
  messages: Message[];
  timestamp: number;
  mode: AppMode;
}
