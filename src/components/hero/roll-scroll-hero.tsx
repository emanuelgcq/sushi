"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PrimaryCTA } from "@/components/ui/primary-cta";
import { site, whatsappLink } from "@/content/site";
import { locations } from "@/content/locations";
import { Star, MapPin, Clock, ArrowRight } from "lucide-react";

/* Logo palette — extracted from the 3D logo */
const LOGO = {
    green: "#6CBF2A",
    blue: "#3BB8E0",
    orange: "#E8621A",
    red: "#D42A2A",
    yellow: "#F5C518",
    purple: "#8B2FC9",
};

export function RollScrollHero() {
    return (
        <section className="relative min-h-[100dvh] overflow-hidden bg-black">
            {/* ── Ambient glow using logo colors ── */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[160px] opacity-[0.07]"
                    style={{ background: `radial-gradient(circle, ${LOGO.green}, transparent 70%)` }}
                />
                <div
                    className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full blur-[140px] opacity-[0.06]"
                    style={{ background: `radial-gradient(circle, ${LOGO.orange}, transparent 70%)` }}
                />
                <div
                    className="absolute top-[30%] right-[20%] w-[30%] h-[30%] rounded-full blur-[120px] opacity-[0.04]"
                    style={{ background: `radial-gradient(circle, ${LOGO.purple}, transparent 70%)` }}
                />
            </div>

            {/* ── Main layout ── */}
            <div className="relative z-10 min-h-[100dvh] lg:h-[100dvh] flex flex-col lg:flex-row items-center justify-center gap-2 sm:gap-4 lg:gap-16 px-6 md:px-12 lg:px-20 xl:px-28 pt-20 pb-10 lg:pt-0 lg:pb-0">

                {/* ── LEFT: Brand side ── */}
                <motion.div
                    className="flex flex-col items-center lg:items-start text-center lg:text-left lg:flex-1 max-w-xl xl:max-w-2xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* Logo */}
                    <Image
                        src="/images/logo.png"
                        alt="Sushi & Cebiches"
                        width={600}
                        height={600}
                        className="w-48 sm:w-64 md:w-80 lg:w-[28rem] h-auto drop-shadow-[0_10px_50px_rgba(0,0,0,0.5)]"
                        priority
                    />

                    {/* Headline with logo-color accent */}
                    <h1 className="mt-0 lg:-mt-4 font-heading text-xl sm:text-2xl md:text-3xl lg:text-[3.2rem] font-black tracking-tight leading-[1.05]">
                        <span className="text-white">Mucho más que un </span>
                        <span
                            className="bg-clip-text text-transparent"
                            style={{
                                backgroundImage: `linear-gradient(135deg, ${LOGO.green}, ${LOGO.blue}, ${LOGO.orange})`,
                            }}
                        >
                            <br />
                            buen rollo.
                        </span>
                    </h1>

                    <p className="mt-2 lg:mt-3 text-xs sm:text-sm md:text-base text-white/50 max-w-sm">
                        Olvida todo lo que sabías sobre frescura: prepárate para la experiencia gastronómica más increíble de tu vida.
                    </p>

                    {/* Divider with logo colors */}
                    <div className="mt-3 lg:mt-5 flex items-center gap-1">
                        {[LOGO.green, LOGO.blue, LOGO.orange, LOGO.red, LOGO.yellow, LOGO.purple].map((c, i) => (
                            <motion.div
                                key={c}
                                className="h-[3px] rounded-full"
                                style={{ backgroundColor: c, width: i === 2 ? 32 : 16 }}
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ delay: 0.4 + i * 0.08, duration: 0.4 }}
                            />
                        ))}
                    </div>

                    {/* CTAs — smaller, refined */}
                    <div className="mt-4 lg:mt-6 flex items-center gap-2 sm:gap-3">
                        <PrimaryCTA
                            size="md"
                            variant="citrus"
                            withArrow
                            href={whatsappLink(site.whatsappMessages.menu)}
                        >
                            Pedir ahora
                        </PrimaryCTA>
                        <PrimaryCTA size="md" variant="outline" href="/menu">
                            Ver menú
                        </PrimaryCTA>
                    </div>

                    {/* Stats row — compact */}
                    <div className="mt-3 lg:mt-5 flex flex-wrap items-center gap-3 lg:gap-4 text-[10px] sm:text-xs text-white/40">
                        <span className="inline-flex items-center gap-1.5">
                            <Star className="w-3.5 h-3.5" style={{ color: LOGO.yellow }} fill={LOGO.yellow} />
                            <span className="text-white/70 font-semibold">4.9</span> en Google
                        </span>
                        <span className="w-px h-3 bg-white/10" />
                        <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" style={{ color: LOGO.green }} />
                            <span className="text-white/70 font-semibold">{locations.length}</span> sedes
                        </span>
                        <span className="w-px h-3 bg-white/10" />
                        <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" style={{ color: LOGO.blue }} />
                            Delivery <span className="text-white/70 font-semibold">30 min</span>
                        </span>
                    </div>
                </motion.div>

                {/* ── RIGHT: Video ── */}
                <motion.div
                    className="lg:flex-1 flex items-center justify-center max-w-md lg:max-w-2xl"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                >
                    <div className="relative">
                        <video
                            className="h-[30vh] sm:h-[35vh] md:h-[45vh] lg:h-[82vh] w-auto object-contain"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="auto"
                        >
                            <source src="/images/rollscroll.mp4" type="video/mp4" />
                        </video>
                        {/* Subtle color ring behind video */}
                        <div
                            className="absolute inset-0 -z-10 rounded-full blur-[80px] opacity-[0.08] scale-75"
                            style={{
                                background: `conic-gradient(from 180deg, ${LOGO.green}, ${LOGO.blue}, ${LOGO.orange}, ${LOGO.purple}, ${LOGO.green})`,
                            }}
                        />
                    </div>
                </motion.div>
            </div>

            {/* ── Bottom: scroll indicator ── */}
            <motion.div
                className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 text-white/20 text-[10px] tracking-[0.2em] uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
            >
                <span>Scroll</span>
                <motion.div animate={{ y: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
                    <ArrowRight className="w-3 h-3 rotate-90" />
                </motion.div>
            </motion.div>
        </section>
    );
}