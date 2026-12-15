'use client';

import React, { useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import { useMotionValueEvent, MotionValue } from 'framer-motion';
import { usePreloader } from '@/context/PreloaderContext';

interface ScrollSequenceCanvasProps {
  frameCount: number;
  progress: MotionValue<number>;
  imagePathPrefix?: string;
}

export function ScrollSequenceCanvas({
  frameCount,
  progress,
  imagePathPrefix = '',
}: ScrollSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastDrawnFrameRef = useRef<number>(-1);
  const { setLoadProgress } = usePreloader();

  const drawFrame = useCallback((img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx || !img) return;

    const rect = canvas.getBoundingClientRect();
    const hRatio = rect.width / img.width;
    const vRatio = rect.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShiftX = (rect.width - img.width * ratio) / 2;
    const centerShiftY = (rect.height - img.height * ratio) / 2;

    ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShiftX,
      centerShiftY,
      img.width * ratio,
      img.height * ratio
    );
  }, []);

  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      contextRef.current = ctx;
      const currentProgress = progress.get();
      const frameIndex = Math.min(frameCount - 1, Math.floor(currentProgress * frameCount));
      if (imagesRef.current[frameIndex]?.complete) {
        drawFrame(imagesRef.current[frameIndex]);
      }
    }
  }, [drawFrame, frameCount, progress]);

  useEffect(() => {
    if (!imagePathPrefix) {
      setLoadProgress(100);
      return;
    }

    let loadedCount = 0;
    const images: HTMLImageElement[] = Array(frameCount).fill(null);
    let isCancelled = false;

    const loadFrame = (i: number) =>
      new Promise<void>((resolve) => {
        if (isCancelled) return resolve();

        const img = new Image();
        const index = i.toString().padStart(3, '0');
        img.src = `${imagePathPrefix}/frame_${index}.jpg`;

        const handleDone = () => {
          if (isCancelled) return resolve();
          loadedCount++;
          const nextProgress = Math.min(100, Math.floor((loadedCount / frameCount) * 100));

          if (loadedCount % 4 === 0 || loadedCount === frameCount) {
            setLoadProgress(nextProgress);
          }

          if (i === 1 && contextRef.current && canvasRef.current) {
            drawFrame(img);
          }
          resolve();
        };

        img.onload = () => {
          images[i - 1] = img;
          handleDone();
        };

        img.onerror = handleDone;
      });

    const startLoading = async () => {
      const BATCH_SIZE = 16;
      for (let i = 1; i <= frameCount; i += BATCH_SIZE) {
        if (isCancelled) return;
        const chunkPromises: Promise<void>[] = [];
        const end = Math.min(i + BATCH_SIZE - 1, frameCount);
        for (let j = i; j <= end; j++) {
          chunkPromises.push(loadFrame(j));
        }
        await Promise.all(chunkPromises);
      }

      if (!isCancelled) {
        setLoadProgress(100);
      }
    };

    startLoading();
    imagesRef.current = images;

    return () => {
      isCancelled = true;
    };
  }, [drawFrame, frameCount, imagePathPrefix, setLoadProgress]);

  useLayoutEffect(() => {
    if (canvasRef.current) {
      contextRef.current = canvasRef.current.getContext('2d', { alpha: false });
      handleResize();
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  useMotionValueEvent(progress, 'change', (latest) => {
    const frameIndex = Math.min(frameCount - 1, Math.floor(latest * frameCount));

    if (frameIndex !== lastDrawnFrameRef.current) {
      const img = imagesRef.current[frameIndex];
      if (img && img.complete) {
        lastDrawnFrameRef.current = frameIndex;
        requestAnimationFrame(() => drawFrame(img));
      }
    }
  });

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  );
}
