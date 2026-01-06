
export interface Sheikh {
  id: string;
  name: string;
  image: string;
  bio: string;
}

export interface Mosque {
  id: string;
  name: string;
  location: string;
  city: string;
  image: string;
}

export interface Lecture {
  id: string;
  title: string;
  youtubeUrl: string;
  thumbnail: string;
  sheikhId: string;
  mosqueId: string;
  date: string;
  views: number;
}

export type ViewType = 'AUTH' | 'HOME' | 'SHEIKHS' | 'MOSQUES' | 'SETTINGS' | 'ADMIN' | 'LECTURE_DETAIL' | 'SHEIKH_DETAIL' | 'MOSQUE_DETAIL';

export interface User {
  id: string;
  email: string;
  role: 'user' | 'admin';
  name: string;
  password?: string;
}

export const YEMEN_GOVERNORATES = [
  "عدن", "صنعاء", "تعز", "حضرموت", "إب", "الحديدة", "لحج", "أبين", "مأرب", "شبوة", "المهرة", "سقطرى"
];
