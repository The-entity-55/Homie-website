"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="relative bg-[#1a1a1a] py-16 text-white">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid gap-12 md:grid-cols-3">
                    {/* Brand */}
                    <div>
                        <h3 className="mb-4 font-serif text-3xl font-bold">HOMIE</h3>
                        <p className="text-sm leading-relaxed text-white/60">
                            Pure Origin. Crafted for the Homies.
                            <br />
                            Coffee that tells a story from cherry to cup.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/80">
                            Quick Links
                        </h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li className="cursor-pointer transition-colors hover:text-white">
                                About Us
                            </li>
                            <li className="cursor-pointer transition-colors hover:text-white">
                                Our Process
                            </li>
                            <li className="cursor-pointer transition-colors hover:text-white">
                                Sustainability
                            </li>
                            <li className="cursor-pointer transition-colors hover:text-white">
                                Wholesale
                            </li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/80">
                            Connect
                        </h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li className="cursor-pointer transition-colors hover:text-white">
                                Instagram
                            </li>
                            <li className="cursor-pointer transition-colors hover:text-white">
                                Facebook
                            </li>
                            <li className="cursor-pointer transition-colors hover:text-white">
                                Twitter
                            </li>
                            <li className="cursor-pointer transition-colors hover:text-white">
                                hello@homiecoffee.com
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <motion.div
                    className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/40"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    © 2026 HOMIE Coffee. All rights reserved.
                </motion.div>
            </div>
        </footer>
    );
}
