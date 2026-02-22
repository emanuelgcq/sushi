"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { GlassCard } from "@/components/ui/glass-card";
import { TagPill } from "@/components/ui/tag-pill";
import { PrimaryCTA } from "@/components/ui/primary-cta";
import { Divider } from "@/components/ui/divider";
import { featuredPromo, promos } from "@/content/promos";
import { whatsappLink, site } from "@/content/site";
import {
    PartyPopper,
    Clock,
    Sparkles,
    Gift,
    Users,
    CalendarDays,
    Pizza,
    Percent,
} from "lucide-react";

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
};

/** Map icon name strings from promos.ts to actual Lucide components */
const iconMap: Record<string, React.ElementType> = {
    Clock,
    Gift,
    Users,
    CalendarDays,
    Pizza,
    Percent,
    Sparkles,
    PartyPopper,
};

export default function PromosPage() {
    return (
        <main className="relative overflow-hidden">
            <div className="fixed inset-0 -z-10 pointer-events-none">
                <div className="absolute top-[10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-aji/[0.03] blur-[120px]" />
                <div className="absolute bottom-[20%] left-[-5%] w-[35vw] h-[35vw] rounded-full bg-citrus/[0.02] blur-[100px]" />
            </div>

            <section className="pt-28 md:pt-36 pb-4">
                <Container>
                    <SectionTitle
                        label="Ofertas especiales"
                        title="Promos & Deals"
                        description={`Porque en ${site.name} siempre hay motivos para celebrar. ¡Aprovecha!`}
                        gradient="fire"
                    />
                </Container>
            </section>

            {/* ═══ FEATURED PROMO — from content ═══ */}
            <section className="pb-8">
                <Container size="lg">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="relative overflow-hidden rounded-3xl ring-1 ring-citrus/20"
                    >
                        <div className="absolute inset-0">
                            <Image
                                src={featuredPromo.image}
                                alt={featuredPromo.title}
                                fill
                                className="object-cover opacity-25"
                                sizes="100vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
                        </div>

                        <div className="relative px-8 py-12 md:px-16 md:py-16 lg:py-20">
                            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-4">
                                        <motion.div
                                            animate={{ rotate: [0, 10, -10, 0] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        >
                                            <PartyPopper className="w-8 h-8 text-citrus" />
                                        </motion.div>
                                        <TagPill variant="aji" size="md">⭐ Promo Destacada</TagPill>
                                    </div>

                                    <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold">
                                        {featuredPromo.title}{" "}
                                        <span className="text-gradient-fire">{featuredPromo.titleAccent}</span>
                                    </h2>

                                    <div className="flex items-baseline gap-3 mt-4">
                                        <span className="font-heading text-6xl md:text-7xl font-black text-gradient-citrus">
                                            ${featuredPromo.price.toFixed(2)}
                                        </span>
                                        {featuredPromo.originalPrice && (
                                            <span className="text-muted-foreground line-through text-lg">
                                                ${featuredPromo.originalPrice.toFixed(2)}
                                            </span>
                                        )}
                                    </div>

                                    <div className="mt-6 space-y-2">
                                        <p className="text-foreground font-medium">Incluye:</p>
                                        <ul className="space-y-1.5 text-muted-foreground">
                                            {featuredPromo.includes.map((item) => (
                                                <li key={item} className="flex items-center gap-2">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-citrus" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="flex items-center gap-2 mt-5 text-sm text-muted-foreground">
                                        <Clock className="w-4 h-4" />
                                        {featuredPromo.conditions}
                                    </div>

                                    <div className="mt-8">
                                        <PrimaryCTA
                                            size="lg"
                                            variant="citrus"
                                            withArrow
                                            href={whatsappLink(featuredPromo.whatsappMessage)}
                                        >
                                            Pedir ahora
                                        </PrimaryCTA>
                                    </div>
                                </div>

                                <div className="relative w-full max-w-sm lg:max-w-md aspect-square shrink-0">
                                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-citrus/20 to-aji/10 blur-2xl" />
                                    <Image
                                        src={featuredPromo.image}
                                        alt={featuredPromo.title}
                                        fill
                                        className="object-cover rounded-3xl"
                                        sizes="(max-width: 1024px) 100vw, 400px"
                                    />
                                    <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </Container>
            </section>

            <Container><Divider spacing="lg" /></Container>

            {/* ═══ OTHER PROMOS — from content ═══ */}
            <section className="section-padding pt-8">
                <Container>
                    <h2 className="font-heading text-3xl font-bold mb-8 text-center">Más Promos 🎉</h2>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                    >
                        {promos.map((promo) => {
                            const Icon = iconMap[promo.icon] || Clock;
                            return (
                                <motion.div key={promo.id} variants={fadeUp}>
                                    <GlassCard interactive glow="citrus" className="h-full flex flex-col">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="p-2.5 rounded-xl bg-citrus/10">
                                                <Icon className="w-6 h-6 text-citrus" />
                                            </div>
                                            <TagPill variant={promo.tagColor} size="sm">{promo.tag}</TagPill>
                                        </div>
                                        <h3 className="font-heading text-xl font-semibold">{promo.title}</h3>
                                        <p className="text-sm text-muted-foreground mt-2 leading-relaxed flex-1">
                                            {promo.description}
                                        </p>
                                        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                                            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                                            <span className="text-xs text-muted-foreground">{promo.validUntil}</span>
                                        </div>
                                    </GlassCard>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    <Divider spacing="lg" />

                    <div className="text-center">
                        <p className="text-muted-foreground mb-4">
                            ¿Quieres saber más sobre nuestras promos? Escríbenos.
                        </p>
                        <PrimaryCTA
                            size="lg"
                            variant="citrus"
                            withArrow
                            href={whatsappLink(site.whatsappMessages.promo)}
                        >
                            Preguntar por promos
                        </PrimaryCTA>
                    </div>
                </Container>
            </section>
        </main>
    );
}
