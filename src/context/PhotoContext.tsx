import { createContext, useContext, type ReactNode } from 'react';
import type { Photo } from '../interface/interface';
import { usePhotoStorage } from '../hooks/usePhotoStorage';

interface PhotoContextType {
  photos: Photo[];
  addPhoto: (photo: Photo) => void;
  getLikedPhotos: () => Photo[];
  getDislikedPhotos: () => Photo[];
  clearPhotos: () => void;
}

const PhotoContext = createContext<PhotoContextType | undefined>(undefined);

export const PhotoProvider = ({ children }: { children: ReactNode }) => {
  const photoStorage = usePhotoStorage();

  return (
    <PhotoContext.Provider value={photoStorage}>
      {children}
    </PhotoContext.Provider>
  );
};

export const usePhotos = () => {
  const context = useContext(PhotoContext);
  if (!context) {
    throw new Error('usePhotos must be used within PhotoProvider');
  }
  return context;
};