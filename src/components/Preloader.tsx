"use client";

import { motion } from "framer-motion";

interface PreloaderProps {
    progress: number;
}

export default function Preloader({ progress }: PreloaderProps) {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background text-white">
            <div className="mb-4 text-2xl font-serif tracking-widest text-white/90">
                HOMIE COFFEE
            </div>
            <div className="relative h-1 w-64 overflow-hidden rounded-full bg-white/20">
                <motion.div
                    className="absolute left-0 top-0 h-full bg-white"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ ease: "linear", duration: 0.1 }}
                />
            </div>
            <div className="mt-2 font-mono text-sm text-white/50">
                Brewing... {Math.round(progress)}%
            </div>
        </div>
    );
}
