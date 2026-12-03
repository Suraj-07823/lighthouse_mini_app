import { useEffect, useState, useRef } from 'react';

export function useCanvasVideo(canvasRef, frameCount = 297) {
    const [loadedCount, setLoadedCount] = useState(0);

    // Constants for correct path resolution
    // Vite serves public/ folder at root
    const imageFolder = "/assets/Home/Frames/";
    const imagePrefix = "ezgif-frame-";

    // We use a ref to store images to avoid re-renders on every load
    const savedImages = useRef([]);

    // Try loading a frame as webp first, fall back to jpg
    const loadFrame = (index, padNumber) => {
        return new Promise((resolve) => {
            const webp = new Image();
            webp.src = `${imageFolder}${imagePrefix}${padNumber}.webp`;
            webp.onload = () => {
                savedImages.current[index] = webp;
                resolve();
            };
            webp.onerror = () => {
                // Try jpg fallback
                const jpg = new Image();
                jpg.src = `${imageFolder}${imagePrefix}${padNumber}.jpg`;
                jpg.onload = () => {
                    savedImages.current[index] = jpg;
                    resolve();
                };
                // If both fail, still resolve so we never get stuck
                jpg.onerror = () => resolve();
            };
        });
    };

    // Preload images on mount
    useEffect(() => {
        let isMounted = true;
        let loadCounter = 0;

        const loadAllFrames = async () => {
            // Load the first 10 frames sequentially to show the page immediately
            const initialFrames = Math.min(10, frameCount);
            
            for (let i = 1; i <= initialFrames; i++) {
                if (!isMounted) return;
                const padded = i.toString().padStart(3, '0');
                await loadFrame(i - 1, padded);
                loadCounter++;
                setLoadedCount(loadCounter);
            }

            // Load the rest in small batches to avoid network queue blocking
            const batchSize = 10;
            for (let i = initialFrames + 1; i <= frameCount; i += batchSize) {
                if (!isMounted) return;
                const promises = [];
                for (let j = 0; j < batchSize && (i + j) <= frameCount; j++) {
                    const idx = i + j;
                    const padded = idx.toString().padStart(3, '0');
                    promises.push(
                        loadFrame(idx - 1, padded).then(() => {
                            loadCounter++;
                            if (isMounted) setLoadedCount(loadCounter);
                        })
                    );
                }
                await Promise.all(promises);
            }
        };

        loadAllFrames();

        return () => {
            isMounted = false;
        };
    }, [frameCount]);

    // Draw function
    const drawFrame = (index) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext('2d', {
            alpha: false,
            colorSpace: 'display-p3'
        });
        if (!context) return;

        // High-DPI Support
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();

        // Only potential resize if dimensions mismatch to avoid clearing unnecessarily if we handle it elsewhere
        // But for a simple approach, we enforce it here or ensures it matches
        if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            context.scale(dpr, dpr);
        }

        // Logical width/height for calculations (CSS pixels)
        const width = rect.width;
        const height = rect.height;

        const imgIndex = Math.min(frameCount - 1, Math.max(0, Math.round(index)));
        const img = savedImages.current[imgIndex];

        if (!img || !img.complete || img.naturalWidth === 0) return;

        // Object Fit: Cover Logic
        const vW = img.naturalWidth;
        const vH = img.naturalHeight;
        const rW = width / vW;
        const rH = height / vH;
        const ratio = Math.max(rW, rH);

        const newW = vW * ratio;
        const newH = vH * ratio;
        const x = (width - newW) / 2;
        const y = (height - newH) / 2;

        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = 'high';

        context.clearRect(0, 0, width, height);
        context.drawImage(img, x, y, newW, newH);
    };

    const MIN_LOADED = Math.min(10, frameCount);
    return {
        progress: (loadedCount / frameCount) * 100,
        isLoading: loadedCount < MIN_LOADED,
        drawFrame
    };
}
