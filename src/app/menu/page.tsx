"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { GlassCard } from "@/components/ui/glass-card";
import { TagPill } from "@/components/ui/tag-pill";
import { PrimaryCTA } from "@/components/ui/primary-cta";
import { Divider } from "@/components/ui/divider";
import { menuCategories, type MenuItem } from "@/content/menu";
import { whatsappLink, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Flame, Sparkles, TrendingUp } from "lucide-react";

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const } },
};

function MenuItemCard({ item }: { item: MenuItem }) {
    return (
        <GlassCard interactive className="group h-full flex flex-col">
            {item.image && (
                <div className="relative aspect-[16/10] -mx-6 -mt-6 mb-4 rounded-t-2xl overflow-hidden">
                    <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
            )}

            <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-heading text-lg font-semibold">{item.name}</h3>
                        {item.isNew && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-mint bg-mint/10 px-2 py-0.5 rounded-full">
                                <Sparkles className="w-3 h-3" /> Nuevo
                            </span>
                        )}
                        {item.isPopular && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-citrus bg-citrus/10 px-2 py-0.5 rounded-full">
                                <TrendingUp className="w-3 h-3" /> Popular
                            </span>
                        )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                        {item.description}
                    </p>
                </div>
                {item.price !== undefined && (
                    <span className="font-heading text-xl font-bold text-citrus whitespace-nowrap">
                        ${item.price.toFixed(2)}
                    </span>
                )}
            </div>

            {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-border">
                    {item.isSpicy && (
                        <span className="inline-flex items-center gap-1 text-[10px] text-aji bg-aji/10 px-2 py-0.5 rounded-full font-medium">
                            <Flame className="w-3 h-3" /> Picante
                        </span>
                    )}
                    {item.tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-[10px] text-muted-foreground bg-white/5 px-2 py-0.5 rounded-full font-medium"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            )}
        </GlassCard>
    );
}

export default function MenuPage() {
    const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);

    const currentCategory = menuCategories.find((c) => c.id === activeCategory)!;

    return (
        <main className="relative overflow-hidden">
            <div className="fixed inset-0 -z-10 pointer-events-none">
                <div className="absolute top-[10%] left-[-5%] w-[40vw] h-[40vw] rounded-full bg-citrus/[0.02] blur-[100px]" />
                <div className="absolute bottom-[10%] right-[-5%] w-[35vw] h-[35vw] rounded-full bg-mint/[0.02] blur-[100px]" />
            </div>

            <section className="pt-28 md:pt-36 pb-8">
                <Container>
                    <SectionTitle
                        label="Nuestra Carta"
                        title="El Menú"
                        description={`${site.slogan} — cada plato es una obra de arte hecha con amor y los mejores ingredientes frescos.`}
                        gradient="citrus"
                    />
                </Container>
            </section>

            {/* Category tabs */}
            <section className="sticky top-16 md:top-20 z-30 bg-background/80 backdrop-blur-xl border-b border-border">
                <Container>
                    <div className="flex overflow-x-auto gap-1 py-3 -mx-5 px-5 sm:-mx-8 sm:px-8 scrollbar-hide">
                        {menuCategories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={cn(
                                    "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 shrink-0",
                                    activeCategory === cat.id
                                        ? "bg-citrus text-primary-foreground shadow-lg shadow-citrus/20"
                                        : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                                )}
                            >
                                <span className="text-base">{cat.emoji}</span>
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Menu items */}
            <section className="section-padding pt-12">
                <Container>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="mb-8">
                                <h2 className="font-heading text-3xl font-bold flex items-center gap-3">
                                    <span className="text-3xl">{currentCategory.emoji}</span>
                                    {currentCategory.name}
                                </h2>
                                <p className="text-muted-foreground mt-2">{currentCategory.description}</p>
                            </div>

                            <motion.div
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                                variants={stagger}
                                initial="hidden"
                                animate="show"
                            >
                                {currentCategory.items.map((item) => (
                                    <motion.div key={item.id} variants={fadeUp}>
                                        <MenuItemCard item={item} />
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>

                    <Divider spacing="lg" />

                    <div className="text-center">
                        <p className="text-muted-foreground mb-4">
                            ¿Ya sabes qué pedir? Escríbenos y lo preparamos al momento.
                        </p>
                        <PrimaryCTA
                            size="lg"
                            variant="citrus"
                            withArrow
                            href={whatsappLink(site.whatsappMessages.menu)}
                        >
                            Pedir por WhatsApp
                        </PrimaryCTA>
                    </div>
                </Container>
            </section>
        </main>
    );
}
