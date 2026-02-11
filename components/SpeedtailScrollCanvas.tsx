"use client";

import { MotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface SpeedtailScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames?: number;
    imageFolderPath?: string;
    className?: string;
}

export default function SpeedtailScrollCanvas({
    scrollYProgress,
    totalFrames = 181,
    imageFolderPath = "/images/mclaren-speedtail-sequence",
    className,
}: SpeedtailScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Preload Images
    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        for (let i = 0; i < totalFrames; i++) {
            const img = new Image();
            // Filename format: ezgif-frame-001.png
            // (i + 1) because files are 1-based index
            const filename = `ezgif-frame-${String(i + 1).padStart(3, "0")}.png`;
            img.src = `${imageFolderPath}/${filename}`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalFrames) {
                    setIsLoaded(true);
                }
            };
            imgArray.push(img);
        }
        setImages(imgArray);
    }, [totalFrames, imageFolderPath]);

    // Draw Frame
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index] || !isLoaded) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Handle High DPI
        const dpr = window.devicePixelRatio || 1;
        // Set internal resolution matches display size * dpr
        // We assume the canvas is styled with w-full h-full, so clientWidth/Height are set
        if (canvas.width !== canvas.clientWidth * dpr || canvas.height !== canvas.clientHeight * dpr) {
            canvas.width = canvas.clientWidth * dpr;
            canvas.height = canvas.clientHeight * dpr;
            ctx.scale(dpr, dpr);
        }

        const img = images[index];
        const canvasWidth = canvas.clientWidth;
        const canvasHeight = canvas.clientHeight;


        // Object Fit: Contain Logic
        const imgAspect = img.width / img.height;
        const canvasAspect = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasAspect > imgAspect) {
            // Canvas is wider than image -> constrain by height
            drawHeight = canvasHeight;
            drawWidth = canvasHeight * imgAspect;
            offsetX = (canvasWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            // Canvas is taller than image -> constrain by width
            drawWidth = canvasWidth;
            drawHeight = canvasWidth / imgAspect;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // React to Scroll
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        // latest is 0 to 1
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(latest * totalFrames)
        );
        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial draw when loaded
    useEffect(() => {
        if (isLoaded) {
            renderFrame(0);
        }
    }, [isLoaded]);


    return (
        <div className={`absolute inset-0 z-0 flex items-center justify-center bg-pagani-black ${className}`}>
            <canvas
                ref={canvasRef}
                className="w-full h-full object-contain"
            />
            {/* Loading Indicator */}
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-pagani-black text-white/50 font-rajdhani animate-pulse">
                    LOADING ASSETS...
                </div>
            )}
        </div>
    );
}
