'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

interface PreloaderResult {
  images: HTMLImageElement[];
  loaded: boolean;
  progress: number;
}

export function useImagePreloader(
  basePath: string,
  frameCount: number,
  padLength: number = 3
): PreloaderResult {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const cacheRef = useRef<Map<string, HTMLImageElement>>(new Map());

  const getFramePath = useCallback(
    (index: number): string => {
      const paddedIndex = String(index).padStart(padLength, '0');
      return `${basePath}/frame-${paddedIndex}.jpg`;
    },
    [basePath, padLength]
  );

  useEffect(() => {
    let cancelled = false;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    const loadImage = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        const path = getFramePath(index);
        
        if (cacheRef.current.has(path)) {
          resolve(cacheRef.current.get(path)!);
          return;
        }

        const img = new Image();
        img.onload = () => {
          cacheRef.current.set(path, img);
          resolve(img);
        };
        img.onerror = reject;
        img.src = path;
      });
    };

    const loadAll = async () => {
      const batchSize = 10;
      
      for (let i = 0; i < frameCount; i += batchSize) {
        if (cancelled) return;

        const batch = [];
        for (let j = i; j < Math.min(i + batchSize, frameCount); j++) {
          batch.push(
            loadImage(j).then((img) => {
              loadedImages[j] = img;
              loadedCount++;
              if (!cancelled) {
                setProgress(loadedCount / frameCount);
              }
            })
          );
        }

        await Promise.all(batch);
      }

      if (!cancelled) {
        setImages(loadedImages);
        setLoaded(true);
        setProgress(1);
      }
    };

    loadAll().catch(console.error);

    return () => {
      cancelled = true;
    };
  }, [basePath, frameCount, getFramePath]);

  return { images, loaded, progress };
}
