import { useState, useEffect } from 'react';
import type { Photo } from '../interface/interface';

const STORAGE_KEY = 'photos';

export const usePhotoStorage = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setPhotos(JSON.parse(stored));
      } catch (error) {
        console.error('Error loading photos:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(photos));
  }, [photos]);

  const addPhoto = (photo: Photo) => {
    setPhotos(prev => [...prev, photo]);
  };

  const getLikedPhotos = () => {
    return photos.filter(photo => photo.status === 'liked');
  };

  const getDislikedPhotos = () => {
    return photos.filter(photo => photo.status === 'disliked');
  };

  const clearPhotos = () => {
    setPhotos([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    photos,
    addPhoto,
    getLikedPhotos,
    getDislikedPhotos,
    clearPhotos,
  };
};