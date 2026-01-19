"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent, motion } from "framer-motion";
import Preloader from "./Preloader";

const FRAME_COUNT = 110;
const FRAME_DIGITS = 3;
const FOLDER_PATH = "/sequence";
const IMAGE_PREFIX = "ezgif-frame-";
const IMAGE_EXT = "jpg";

export default function CoffeeScroll() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);

    const { scrollYProgress } = useScroll({
        target: scrollContainerRef,
        offset: ["start start", "end end"],
    });

    // Map scroll 0-1 to frame index 0-(FRAME_COUNT-1)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        const loadImages = async () => {
            for (let i = 1; i <= FRAME_COUNT; i++) {
                const img = new Image();
                const paddedIndex = i.toString().padStart(FRAME_DIGITS, "0");
                img.src = `${FOLDER_PATH}/${IMAGE_PREFIX}${paddedIndex}.${IMAGE_EXT}`;

                await new Promise<void>((resolve) => {
                    img.onload = () => {
                        loadedCount++;
                        setLoadProgress((loadedCount / FRAME_COUNT) * 100);
                        resolve();
                    };
                    img.onerror = () => resolve(); // Skip error frames but don't block
                });
                imgArray[i - 1] = img;
            }
            setImages(imgArray);
            setIsLoading(false);
        };

        loadImages();
    }, []);

    // Draw logic
    const drawImage = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];
        if (!img) return;

        // Set canvas size to window size
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Object contain logic
        const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    useMotionValueEvent(frameIndex, "change", (latest) => {
        if (!isLoading) {
            const index = Math.floor(latest);
            requestAnimationFrame(() => drawImage(index));
        }
    });

    // Initial draw after loading
    useEffect(() => {
        if (!isLoading) {
            drawImage(0);
        }
    }, [isLoading]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (!isLoading) {
                // Redraw current frame
                drawImage(Math.floor(frameIndex.get()));
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [isLoading, frameIndex]);


    return (
        <>
            {isLoading && <Preloader progress={loadProgress} />}
            <div ref={scrollContainerRef} className="relative h-[600vh] bg-background">
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    <canvas ref={canvasRef} className="block h-full w-full" />

                    {/* Text Overlays - Alternating Right/Left with Enhanced Content */}
                    <OverlayText
                        start={0}
                        end={0.15}
                        title="HOMIE Coffee"
                        subtitle="Pure Origin. Crafted with Passion."
                        side="right"
                        progress={scrollYProgress}
                    />
                    <OverlayText
                        start={0.18}
                        end={0.32}
                        title="The Cherry"
                        subtitle="Hand-picked at peak ripeness from sustainable farms in the highlands."
                        side="left"
                        progress={scrollYProgress}
                    />
                    <OverlayText
                        start={0.35}
                        end={0.48}
                        title="The Bean"
                        subtitle="Carefully extracted and dried to preserve natural sugars and complexity."
                        side="right"
                        progress={scrollYProgress}
                    />
                    <OverlayText
                        start={0.51}
                        end={0.64}
                        title="Perfectly Roasted"
                        subtitle="Small-batch roasting unlocks rich flavors and aromatic depth."
                        side="left"
                        progress={scrollYProgress}
                    />
                    <OverlayText
                        start={0.67}
                        end={0.80}
                        title="Precision Ground"
                        subtitle="Freshly ground to unlock maximum flavor for every brewing method."
                        side="right"
                        progress={scrollYProgress}
                    />
                    <OverlayText
                        start={0.83}
                        end={1.0}
                        title="Made for the Homies"
                        subtitle="Every cup tells a story from cherry to craft."
                        side="left"
                        progress={scrollYProgress}
                        isCta
                    />
                </div>
            </div>
        </>
    );
}

function OverlayText({ start, end, title, subtitle, side, progress, isCta }: any) {
    const opacity = useTransform(progress, [start, start + 0.05, end - 0.05, end], [0, 1, 1, 0]);
    const x = useTransform(progress, [start, end], [side === "right" ? 100 : -100, 0]);

    return (
        <motion.div
            style={{ opacity, x }}
            className={`absolute top-0 flex h-full w-full items-center pointer-events-none ${side === "right" ? "justify-end pr-8 md:pr-16 lg:pr-24" : "justify-start pl-8 md:pl-16 lg:pl-24"
                }`}
        >
            <div className={`max-w-lg ${side === "right" ? "text-right" : "text-left"}`}>
                <h2 className={`font-serif text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-3 ${isCta ? "text-white" : "text-white/95"}`}>
                    {title}
                </h2>
                <p className="text-sm md:text-base lg:text-lg leading-relaxed text-white/70 font-sans max-w-md">
                    {subtitle}
                </p>
                {isCta && (
                    <button className="pointer-events-auto mt-8 rounded-full bg-white px-8 py-3 text-sm font-bold tracking-widest text-background transition-transform hover:scale-105 lg:px-10 lg:py-4">
                        ORDER NOW
                    </button>
                )}
            </div>
        </motion.div>
    );
}
