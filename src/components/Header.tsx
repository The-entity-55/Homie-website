"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-lg shadow-lg" : "bg-transparent"
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <nav className="container mx-auto flex items-center justify-between px-6 py-6 lg:px-12">
                {/* Logo */}
                <div className="font-serif text-2xl font-bold tracking-tight text-white lg:text-3xl">
                    HOMIE
                </div>

                {/* Navigation */}
                <ul className="hidden items-center gap-8 text-sm font-medium text-white/80 md:flex lg:gap-12">
                    <li className="cursor-pointer transition-colors hover:text-white">
                        Home
                    </li>
                    <li className="cursor-pointer transition-colors hover:text-white">
                        Our Story
                    </li>
                    <li className="cursor-pointer transition-colors hover:text-white">
                        Products
                    </li>
                    <li className="cursor-pointer transition-colors hover:text-white">
                        Contact
                    </li>
                </ul>

                {/* CTA Button */}
                <button className="rounded-full bg-white px-6 py-2.5 text-sm font-bold tracking-wide text-background transition-transform hover:scale-105 lg:px-8 lg:py-3">
                    ORDER NOW
                </button>
            </nav>
        </motion.header>
    );
}
