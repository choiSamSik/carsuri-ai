'use client';

import useToastStore from '@/store/toast.store';
import { useCallback, useEffect, useState } from 'react';
import { Crop } from 'react-image-crop';

interface Props {
  photo?: string;
  aspectRatio: number;
}
export function useCropImage({ photo, aspectRatio }: Props) {
  const [renderedWidth, setRenderedWidth] = useState<number | undefined>();
  const [renderedHeight, setRenderedHeight] = useState<number | undefined>();
  const [crop, setCrop] = useState<Crop>();

  const MAX_SIZE = 10 * 1024 * 1024;
  const showToast = useToastStore((state) => state.showToast);

  useEffect(() => {
    if (typeof renderedWidth === 'number' && typeof renderedHeight === 'number') {
      let cropWidth, cropHeight;
      const containerRatio = renderedWidth / renderedHeight;

      if (containerRatio > aspectRatio) {
        cropHeight = renderedHeight;
        cropWidth = cropHeight * aspectRatio;
      } else {
        cropWidth = renderedWidth;
        cropHeight = cropWidth / aspectRatio;
      }

      setCrop({ x: 0, y: 0, width: cropWidth, height: cropHeight, unit: 'px' });
    }
  }, [renderedWidth, renderedHeight, aspectRatio]);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    const rect = img.getBoundingClientRect();

    setRenderedWidth(rect.width);
    setRenderedHeight(rect.height);
    return { renderedWidth: rect.width, renderedHeight: rect.height };
  };

  const handleImageError = () => {
    showToast('이미지를 불러오는데에 실패했어요.', 'mid-center');
  };

  const loadImage = (src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = (err) => reject(err);
      img.src = src;
    });
  };

  const canvasToBlob = (canvas: HTMLCanvasElement, quality: number): Promise<Blob | null> => {
    return new Promise((resolve) => {
      canvas.toBlob(
        (blob) => {
          resolve(blob);
        },
        'image/jpeg',
        quality,
      );
    });
  };

  const getBlob = useCallback(async (): Promise<Blob | null> => {
    if (
      !photo ||
      !renderedWidth ||
      !renderedHeight ||
      !crop ||
      crop.x == null ||
      crop.y == null ||
      crop.width == null ||
      crop.height == null
    ) {
      return null;
    }

    const image = await loadImage(photo);
    const naturalWidth = image.naturalWidth;
    const naturalHeight = image.naturalHeight;

    const rX = crop.unit === '%' ? (crop.x / 100) * renderedWidth : crop.x;
    const rY = crop.unit === '%' ? (crop.y / 100) * renderedHeight : crop.y;
    const rW = crop.unit === '%' ? (crop.width / 100) * renderedWidth : crop.width;
    const rH = crop.unit === '%' ? (crop.height / 100) * renderedHeight : crop.height;

    if (rX == null || rY == null || rW == null || rH == null) {
      return null;
    }

    const scaleX = naturalWidth / renderedWidth;
    const scaleY = naturalHeight / renderedHeight;

    const nX = rX * scaleX;
    const nY = rY * scaleY;
    const nW = rW * scaleX;
    const nH = rH * scaleY;

    if (nW <= 0 || nH <= 0) {
      return null;
    }

    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(nW);
    canvas.height = Math.floor(nH);
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.drawImage(image, nX, nY, nW, nH, 0, 0, nW, nH);

    let minQ = 0.1;
    let maxQ = 1.0;
    let resultBlob: Blob | null = null;

    while (minQ <= maxQ) {
      const midQ = (minQ + maxQ) / 2;
      const testBlob = await canvasToBlob(canvas, midQ);
      if (!testBlob) return null;

      console.log(testBlob.size);
      if (testBlob.size > MAX_SIZE) {
        maxQ = midQ - 0.05;
      } else {
        resultBlob = testBlob;
        minQ = midQ + 0.05;
      }
    }

    if (!resultBlob) {
      const lastTry = await canvasToBlob(canvas, 0.1);
      if (lastTry && lastTry.size <= MAX_SIZE) {
        return lastTry;
      } else {
        showToast('이미지 크기가 너무 큽니다.', 'mid-center');
        return null;
      }
    }

    return resultBlob;
  }, [photo, crop, renderedWidth, renderedHeight]);

  return { getBlob, handleImageLoad, handleImageError, crop, setCrop };
}
