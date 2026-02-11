"use client";

import { MotionValue, useTransform, motion } from "framer-motion";
import { carData } from "../data/carData";

interface SpeedtailExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function SpeedtailExperience({ scrollYProgress }: SpeedtailExperienceProps) {
    // Scroll Phases:
    // 0.0 - 0.33: Hero
    // 0.33 - 0.66: Design
    // 0.66 - 1.0: Engine

    // Opacity Transforms
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2, 0.25], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
    const heroPointerEvents = useTransform(scrollYProgress, (v) => (v < 0.25 ? "auto" : "none"));

    const designOpacity = useTransform(
        scrollYProgress,
        [0.25, 0.35, 0.55, 0.65],
        [0, 1, 1, 0]
    );
    const designY = useTransform(scrollYProgress, [0.25, 0.35], [50, 0]);

    const engineOpacity = useTransform(
        scrollYProgress,
        [0.65, 0.75, 1],
        [0, 1, 1]
    );
    const engineY = useTransform(scrollYProgress, [0.65, 0.75], [50, 0]);


    return (
        <div className="absolute inset-0 w-full h-full pointer-events-none z-10 flex flex-col justify-center px-8 md:px-24">
            {/* HERO SECTION */}
            <motion.div
                className="absolute top-1/2 left-8 md:left-24 transform -translate-y-1/2"
                style={{ opacity: heroOpacity, y: heroY, pointerEvents: heroPointerEvents }}
            >
                <h1 className="text-6xl md:text-9xl font-bold font-orbitron text-white uppercase tracking-tighter mb-4">
                    {carData.hero.title}
                </h1>
                <div className="flex items-center gap-6">
                    <span className="text-3xl text-pagani-gold font-rajdhani font-semibold">
                        {carData.hero.price}
                    </span>
                    <button className="px-8 py-3 border border-white/20 bg-white/5 backdrop-blur-sm text-white font-rajdhani tracking-[0.2em] hover:bg-white/10 transition-colors pointer-events-auto">
                        {carData.hero.cta.toUpperCase()}
                    </button>
                </div>
            </motion.div>

            {/* DESIGN SECTION */}
            <motion.div
                className="absolute bottom-24 left-8 md:left-24 max-w-2xl"
                style={{ opacity: designOpacity, y: designY }}
            >
                <h2 className="text-4xl md:text-5xl font-orbitron text-white mb-6 uppercase border-l-4 border-pagani-gold pl-6">
                    {carData.design.title}
                </h2>
                <p className="text-xl md:text-2xl font-rajdhani text-gray-300 leading-relaxed">
                    {carData.design.description}
                </p>
            </motion.div>

            {/* ENGINE SECTION */}
            <motion.div
                className="absolute top-1/3 right-8 md:right-24 text-right"
                style={{ opacity: engineOpacity, y: engineY }}
            >
                <h2 className="text-5xl md:text-7xl font-orbitron text-white mb-8">
                    {carData.engine.title}
                </h2>
                <div className="space-y-6">
                    <div>
                        <p className="text-pagani-gold font-rajdhani tracking-widest text-sm uppercase mb-1">
                            Powertrain
                        </p>
                        <p className="text-3xl md:text-4xl font-orbitron text-white">
                            {carData.engine.specs.type}
                        </p>
                    </div>
                    <div>
                        <p className="text-pagani-gold font-rajdhani tracking-widest text-sm uppercase mb-1">
                            Output
                        </p>
                        <p className="text-5xl md:text-6xl font-orbitron text-white">
                            {carData.engine.specs.power}
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
                style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
            >
                <span className="text-xs font-rajdhani tracking-[0.3em] text-white/50">SCROLL TO EXPLORE</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-pagani-gold to-transparent"></div>
            </motion.div>
        </div>
    );
}
