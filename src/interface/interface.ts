// src/interface/interface.ts
export interface Photo {
  id: string;
  url: string;
  status: 'liked' | 'disliked' | 'viewed';
  timestamp: number;
}

export interface PhotoState {
  photos: Photo[];
  currentPhoto: Photo | null;
}