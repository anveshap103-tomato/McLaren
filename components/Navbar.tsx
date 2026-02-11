"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center transition-all duration-300",
                scrolled && "backdrop-blur-md bg-pagani-black/50 border-b border-white/10"
            )}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="flex items-center gap-4">
                {/* Simple Text Logo as replacement for Image if not available, or could use an SVG */}
                <span className="font-orbitron text-2xl font-bold tracking-widest text-white">
                    McLAREN
                </span>
            </div>

            <button className="relative px-6 py-2 overflow-hidden group border border-pagani-gold/50 rounded-sm">
                <span className="absolute inset-0 w-full h-full bg-pagani-gold/10 group-hover:bg-pagani-gold/20 transition-colors duration-300"></span>
                <span className="font-rajdhani font-medium tracking-[0.2em] text-sm text-white group-hover:text-bright-gold transition-colors">
                    INQUIRE
                </span>
            </button>
        </motion.nav>
    );
}
