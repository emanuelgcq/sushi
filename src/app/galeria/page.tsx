"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { PrimaryCTA } from "@/components/ui/primary-cta";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";
import { X, Play, ChevronLeft, ChevronRight } from "lucide-react";

const galleryItems = [
    {
        id: 1,
        src: "/images/528049639_18514656415039841_8733125486886269754_n.jpg",
        alt: "Roll tempura con salmón flambeado",
        category: "food",
        span: "col-span-2 row-span-2",
    },
    {
        id: 2,
        src: "/images/562018666_18528305509039841_2551904082696393908_n.jpg",
        alt: "Soy wrap roll colorido",
        category: "food",
        span: "col-span-1 row-span-1",
    },
    {
        id: 3,
        src: "/images/631943026_18554603155039841_4224514053922875698_n.jpg",
        alt: "Cebiche clásico con tostones",
        category: "food",
        span: "col-span-1 row-span-1",
    },
    {
        id: 4,
        src: "/images/474945584_18478851754039841_5983407456370705826_n.jpg",
        alt: "Bar premium del restaurante",
        category: "ambiance",
        span: "col-span-2 row-span-1",
    },
    {
        id: 5,
        src: "/images/561643642_18528305566039841_3483097904639501653_n.jpg",
        alt: "Poke bowl nikkei",
        category: "food",
        span: "col-span-1 row-span-1",
    },
    {
        id: 6,
        src: "/images/562135576_18528305539039841_7160810043849719899_n.jpg",
        alt: "Bowl teriyaki con arroz",
        category: "food",
        span: "col-span-1 row-span-1",
    },
    {
        id: 7,
        src: "/images/474922959_18478851763039841_4782604300661068365_n.jpg",
        alt: "Interior colorido del local",
        category: "ambiance",
        span: "col-span-1 row-span-1",
    },
    {
        id: 8,
        src: "/images/563045067_18528305518039841_2187872881167480134_n.jpg",
        alt: "Langostino tempura crujiente",
        category: "food",
        span: "col-span-1 row-span-1",
    },
    {
        id: 9,
        src: "/images/622031426_18549244270039841_8001660218668777953_n.jpg",
        alt: "Sushi boat para compartir",
        category: "food",
        span: "col-span-2 row-span-1",
    },
    {
        id: 10,
        src: "/images/624291816_18549244255039841_4024053069171220604_n.jpg",
        alt: "Barco de sushi con langostino",
        category: "food",
        span: "col-span-1 row-span-1",
    },
    {
        id: 11,
        src: "/images/628869963_18552861001039841_4715059516830483725_n.jpg",
        alt: "Party box delivery",
        category: "food",
        span: "col-span-1 row-span-1",
    },
    {
        id: 12,
        src: "/images/562077358_18528305488039841_6074137489209761679_n.jpg",
        alt: "Roll con wakame y mayo spicy",
        category: "food",
        span: "col-span-1 row-span-1",
    },
];

const reelEmbeds = [
    {
        id: "reel-1",
        title: "Cómo hacemos nuestro Roll Nikkei 🍣",
        embedUrl: "",
        thumbnail: "/images/528049639_18514656415039841_8733125486886269754_n.jpg",
    },
    {
        id: "reel-2",
        title: "Cebiche prep — frescura total 🍋",
        embedUrl: "",
        thumbnail: "/images/631943026_18554603155039841_4224514053922875698_n.jpg",
    },
];

const categories = [
    { id: "all", label: "Todo" },
    { id: "food", label: "Comida" },
    { id: "ambiance", label: "Ambiente" },
];

export default function GaleriaPage() {
    const [activeFilter, setActiveFilter] = useState("all");
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const filteredItems =
        activeFilter === "all"
            ? galleryItems
            : galleryItems.filter((item) => item.category === activeFilter);

    const openLightbox = (index: number) => setLightboxIndex(index);
    const closeLightbox = () => setLightboxIndex(null);
    const goNext = () => {
        if (lightboxIndex !== null) {
            setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
        }
    };
    const goPrev = () => {
        if (lightboxIndex !== null) {
            setLightboxIndex(
                (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
            );
        }
    };

    return (
        <main className="relative overflow-hidden">
            <div className="fixed inset-0 -z-10 pointer-events-none">
                <div className="absolute top-[15%] left-[-5%] w-[40vw] h-[40vw] rounded-full bg-mint/[0.02] blur-[120px]" />
                <div className="absolute bottom-[15%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-citrus/[0.02] blur-[100px]" />
            </div>

            {/* Header */}
            <section className="pt-28 md:pt-36 pb-4">
                <Container>
                    <SectionTitle
                        label="Nuestra vibra"
                        title="Galería"
                        description={`Cada imagen cuenta una historia de sabor, frescura y ${site.concept}. Esto es ${site.name}.`}
                        gradient="brand"
                    />
                </Container>
            </section>

            {/* Filter tabs */}
            <section className="pb-8">
                <Container>
                    <div className="flex justify-center gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveFilter(cat.id)}
                                className={cn(
                                    "px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                                    activeFilter === cat.id
                                        ? "bg-citrus text-primary-foreground"
                                        : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                                )}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Gallery grid */}
            <section className="section-padding pt-4">
                <Container>
                    <motion.div
                        layout
                        className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[240px]"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredItems.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    className={cn(
                                        "relative rounded-2xl overflow-hidden cursor-pointer group ring-1 ring-white/5",
                                        item.span
                                    )}
                                    onClick={() => openLightbox(index)}
                                >
                                    <Image
                                        src={item.src}
                                        alt={item.alt}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        sizes="(max-width: 768px) 50vw, 25vw"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="w-12 h-12 rounded-full glass-strong flex items-center justify-center">
                                            <svg
                                                className="w-5 h-5 text-white"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                            </svg>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {/* Reels section */}
                    <div className="mt-16">
                        <h2 className="font-heading text-2xl font-bold mb-6 text-center">
                            Reels & Videos 🎬
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {reelEmbeds.map((reel) => (
                                <div
                                    key={reel.id}
                                    className="relative aspect-[9/16] max-h-[500px] mx-auto w-full max-w-[280px] rounded-2xl overflow-hidden ring-1 ring-white/10 group cursor-pointer"
                                >
                                    <Image
                                        src={reel.thumbnail}
                                        alt={reel.title}
                                        fill
                                        className="object-cover"
                                        sizes="280px"
                                    />
                                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <Play className="w-8 h-8 text-white fill-white ml-1" />
                                        </div>
                                        <p className="text-sm font-medium text-white text-center px-4">
                                            {reel.title}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {site.social.instagram && (
                            <p className="text-center text-sm text-muted-foreground mt-6">
                                Síguenos en{" "}
                                <a
                                    href={site.social.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-citrus hover:underline"
                                >
                                    @sushiycebiches
                                </a>{" "}
                                para más contenido 📸
                            </p>
                        )}
                    </div>
                </Container>
            </section>

            {/* Lightbox modal */}
            <AnimatePresence>
                {lightboxIndex !== null && filteredItems[lightboxIndex] && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm"
                        onClick={closeLightbox}
                    >
                        {/* Close button */}
                        <button
                            onClick={closeLightbox}
                            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
                        >
                            <X className="w-6 h-6 text-white" />
                        </button>

                        {/* Nav buttons */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goPrev();
                            }}
                            className="absolute left-4 md:left-8 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
                        >
                            <ChevronLeft className="w-6 h-6 text-white" />
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goNext();
                            }}
                            className="absolute right-4 md:right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
                        >
                            <ChevronRight className="w-6 h-6 text-white" />
                        </button>

                        {/* Image */}
                        <motion.div
                            key={lightboxIndex}
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.92 }}
                            transition={{ duration: 0.25 }}
                            className="relative max-w-[90vw] max-h-[85vh] aspect-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={filteredItems[lightboxIndex].src}
                                alt={filteredItems[lightboxIndex].alt}
                                width={1200}
                                height={900}
                                className="object-contain max-h-[85vh] w-auto rounded-lg"
                                sizes="90vw"
                            />
                            <p className="text-center text-sm text-white/60 mt-4">
                                {filteredItems[lightboxIndex].alt}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}
