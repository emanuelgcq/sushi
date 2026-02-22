"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { GlassCard } from "@/components/ui/glass-card";
import { TagPill } from "@/components/ui/tag-pill";
import { PrimaryCTA } from "@/components/ui/primary-cta";
import { locations } from "@/content/locations";
import { site, whatsappLinkForLocation } from "@/content/site";
import {
    MapPin,
    Phone,
    Clock,
    Navigation,
    Sparkles,
    Car,
    Truck,
    UtensilsCrossed,
    Baby,
    Wine,
} from "lucide-react";

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
};

const featureIcons: Record<string, React.ElementType> = {
    Terraza: UtensilsCrossed,
    Delivery: Truck,
    Parking: Car,
    "Take Away": Navigation,
    Eventos: Wine,
    "Vista al Mar": MapPin,
    "Barra de Cócteles": Wine,
    "Valet Parking": Car,
    "Kids Friendly": Baby,
};

export default function SedesPage() {
    return (
        <main className="relative overflow-hidden">
            <div className="fixed inset-0 -z-10 pointer-events-none">
                <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-ocean/[0.03] blur-[120px]" />
                <div className="absolute bottom-[10%] right-[-5%] w-[35vw] h-[35vw] rounded-full bg-citrus/[0.02] blur-[100px]" />
            </div>

            <section className="pt-28 md:pt-36 pb-4">
                <Container>
                    <SectionTitle
                        label="Encuéntranos"
                        title="Nuestras Sedes"
                        description={`${locations.length} ciudades, 1 solo sabor. Encuentra tu ${site.name} más cercano y ven a vivir el ${site.concept}.`}
                        gradient="brand"
                    />
                </Container>
            </section>

            <section className="section-padding pt-8">
                <Container>
                    <motion.div
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                    >
                        {locations.map((loc) => (
                            <motion.div key={loc.id} id={loc.id} variants={fadeUp} className="scroll-mt-24">
                                <GlassCard intensity="medium" className="h-full">
                                    <div className="flex items-start justify-between gap-3 mb-5">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h2 className="font-heading text-2xl font-bold">{loc.city}</h2>
                                                {loc.isNew && (
                                                    <TagPill variant="mint" size="sm" icon={<Sparkles className="w-3 h-3" />}>
                                                        Nueva
                                                    </TagPill>
                                                )}
                                            </div>
                                            <p className="text-sm text-muted-foreground">{loc.name}</p>
                                        </div>
                                        <MapPin className="w-6 h-6 text-citrus shrink-0" />
                                    </div>

                                    <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-5 ring-1 ring-white/10">
                                        <iframe
                                            src={loc.mapEmbed}
                                            width="100%"
                                            height="100%"
                                            className="absolute inset-0 border-0 grayscale contrast-125 opacity-70 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
                                            loading="lazy"
                                            title={`Mapa de ${loc.city}`}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                                        <div className="flex items-start gap-3">
                                            <MapPin className="w-4 h-4 text-citrus mt-1 shrink-0" />
                                            <div>
                                                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Dirección</p>
                                                <p className="text-sm">{loc.address}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <Phone className="w-4 h-4 text-citrus mt-1 shrink-0" />
                                            <div>
                                                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Teléfono</p>
                                                <a href={`tel:${loc.phoneDisplay.replace(/\s|-/g, "")}`} className="text-sm hover:text-citrus transition-colors">
                                                    {loc.phoneDisplay}
                                                </a>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <Clock className="w-4 h-4 text-citrus mt-1 shrink-0" />
                                            <div>
                                                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Horario L–V</p>
                                                <p className="text-sm">{loc.hours.weekdays}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <Clock className="w-4 h-4 text-mint mt-1 shrink-0" />
                                            <div>
                                                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Horario S–D</p>
                                                <p className="text-sm">{loc.hours.weekends}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-5">
                                        {loc.features.map((feat) => {
                                            const Icon = featureIcons[feat] || MapPin;
                                            return (
                                                <TagPill key={feat} variant="muted" size="sm" icon={<Icon className="w-3 h-3" />}>
                                                    {feat}
                                                </TagPill>
                                            );
                                        })}
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <PrimaryCTA
                                            size="sm"
                                            variant="citrus"
                                            href={whatsappLinkForLocation(loc.city, loc.whatsapp || undefined)}
                                        >
                                            WhatsApp {loc.city}
                                        </PrimaryCTA>
                                        <PrimaryCTA
                                            size="sm"
                                            variant="outline"
                                            href={`https://www.google.com/maps/search/?api=1&query=${loc.coordinates.lat},${loc.coordinates.lng}`}
                                        >
                                            Cómo llegar
                                        </PrimaryCTA>
                                    </div>
                                </GlassCard>
                            </motion.div>
                        ))}
                    </motion.div>
                </Container>
            </section>
        </main>
    );
}
