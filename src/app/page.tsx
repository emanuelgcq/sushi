"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { PrimaryCTA } from "@/components/ui/primary-cta";
import { TagPill } from "@/components/ui/tag-pill";
import { GlassCard } from "@/components/ui/glass-card";
import { Divider } from "@/components/ui/divider";
import { RollScrollHero } from "@/components/hero/roll-scroll-hero";
import { site, whatsappLink } from "@/content/site";
import { locations } from "@/content/locations";
import { featuredPromo } from "@/content/promos";
import {
  MapPin,
  Zap,
  Heart,
  Users,
  Clock,
  PartyPopper,
  ChevronRight,
} from "lucide-react";

/* ── Animation variants ── */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
};
const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6 } },
};

/* ── Signature Picks data (real photos) ── */
const signaturePicks = [
  {
    id: "tempura-roll",
    name: "Roll Tempura",
    desc: "Salmón flambeado, queso crema, aguacate y salsa teriyaki artesanal.",
    image: "/images/528049639_18514656415039841_8733125486886269754_n.jpg",
    tag: "Nikkei",
    tagColor: "citrus" as const,
    price: "$14.99",
  },
  {
    id: "poke-bowl",
    name: "Bowl Nikkei",
    desc: "Salmón, pulpo, wakame, edamame y sésamo sobre arroz sushi.",
    image: "/images/561643642_18528305566039841_3483097904639501653_n.jpg",
    tag: "Fresh",
    tagColor: "mint" as const,
    price: "$13.99",
  },
  {
    id: "soy-wrap",
    name: "Soy Wrap Roll",
    desc: "Atún, salmón, aguacate y vegetales envueltos en hoja de soya.",
    image: "/images/562018666_18528305509039841_2551904082696393908_n.jpg",
    tag: "Light",
    tagColor: "mint" as const,
    price: "$15.99",
  },
  {
    id: "wakame-roll",
    name: "Roll Wakame",
    desc: "Langostino tempura cubierto de ensalada wakame y mayo spicy.",
    image: "/images/562077358_18528305488039841_6074137489209761679_n.jpg",
    tag: "Spicy",
    tagColor: "aji" as const,
    price: "$16.99",
  },
  {
    id: "teriyaki-bowl",
    name: "Bowl Teriyaki",
    desc: "Pollo teriyaki con vegetales salteados, edamame y arroz frito.",
    image: "/images/562135576_18528305539039841_7160810043849719899_n.jpg",
    tag: "Comfort",
    tagColor: "citrus" as const,
    price: "$11.99",
  },
  {
    id: "cebiche-clasico",
    name: "Cebiche Clásico",
    desc: "Corvina fresca con leche de tigre, cebolla morada y tostones.",
    image: "/images/631943026_18554603155039841_4224514053922875698_n.jpg",
    tag: "Peruano",
    tagColor: "citrus" as const,
    price: "$12.99",
  },
];

/* ── #BuenRollo bullets ── */
const buenRolloFeatures = [
  {
    icon: Zap,
    title: "Fusión Nikkei Única",
    desc: "Japón + Perú + Venezuela. Técnicas orientales con ingredientes y sazón latina.",
    accent: "from-citrus to-amber-400",
  },
  {
    icon: Heart,
    title: "Frescura Obsesiva",
    desc: "Nunca congelado. Productos del día, cortados al momento, servidos con amor.",
    accent: "from-mint to-emerald-400",
  },
  {
    icon: Users,
    title: "Combos para tu Squad",
    desc: "Barcos, party boxes y combos diseñados para compartir y pasarla bien juntos.",
    accent: "from-aji to-rose-400",
  },
];

/* ── Gallery preview images ── */
const galleryPreviewImages = [
  { src: "/images/528049639_18514656415039841_8733125486886269754_n.jpg", alt: "Tempura roll", span: "col-span-2 row-span-2" },
  { src: "/images/474945584_18478851754039841_5983407456370705826_n.jpg", alt: "Bar del restaurante", span: "col-span-1 row-span-1" },
  { src: "/images/622031426_18549244270039841_8001660218668777953_n.jpg", alt: "Sushi boat platter", span: "col-span-1 row-span-1" },
  { src: "/images/474922959_18478851763039841_4782604300661068365_n.jpg", alt: "Ambiente interior", span: "col-span-1 row-span-1" },
  { src: "/images/628869963_18552861001039841_4715059516830483725_n.jpg", alt: "Party box", span: "col-span-1 row-span-1" },
  { src: "/images/563045067_18528305518039841_2187872881167480134_n.jpg", alt: "Tempura shrimp", span: "col-span-1 row-span-1" },
  { src: "/images/624291816_18549244255039841_4024053069171220604_n.jpg", alt: "Sushi platter", span: "col-span-1 row-span-1" },
];

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      {/* ═══════════════════════════════════════════════════
          SECTION 1: HERO — Scroll-synced roll video
         ═══════════════════════════════════════════════════ */}
      <RollScrollHero />

      {/* ═══════════════════════════════════════════════════
          SECTION 2: SIGNATURE PICKS — 6 cards with hover
         ═══════════════════════════════════════════════════ */}
      <section className="section-padding">
        <Container>
          <SectionTitle
            label="Lo más pedido"
            title="Signature Picks"
            description="Los platos que nos hicieron famosos — cada uno contado por sus ingredientes y su vibra."
            gradient="citrus"
          />

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {signaturePicks.map((dish) => (
              <motion.div key={dish.id} variants={fadeUp}>
                <GlassCard interactive glow={dish.tagColor} className="h-full group p-0 overflow-hidden">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* Tag overlay */}
                    <div className="absolute top-3 right-3">
                      <TagPill variant={dish.tagColor} size="sm">
                        {dish.tag}
                      </TagPill>
                    </div>

                    {/* Price overlay */}
                    <div className="absolute bottom-3 left-4">
                      <span className="font-heading text-2xl font-bold text-white drop-shadow-lg">
                        {dish.price}
                      </span>
                    </div>
                  </div>

                  {/* Text content */}
                  <div className="p-5 pt-4">
                    <h3 className="font-heading text-lg font-semibold group-hover:text-citrus transition-colors">
                      {dish.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                      {dish.desc}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <PrimaryCTA variant="outline" href="/menu" withArrow>
              Ver carta completa
            </PrimaryCTA>
          </div>
        </Container>
      </section>

      <Container><Divider spacing="lg" /></Container>

      {/* ═══════════════════════════════════════════════════
          SECTION 3: LA EXPERIENCIA #BUENROLLO — 3 big bullets
         ═══════════════════════════════════════════════════ */}
      <section className="section-padding">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: image collage */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid grid-cols-2 gap-3">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden ring-1 ring-white/10">
                  <Image
                    src="/images/474945584_18478851754039841_5983407456370705826_n.jpg"
                    alt="Bar premium Sushi&Cebiches"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden ring-1 ring-white/10 mt-8">
                  <Image
                    src="/images/474922959_18478851763039841_4782604300661068365_n.jpg"
                    alt="Interior restaurante Sushi&Cebiches"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
              {/* Floating badge on top of images */}
              <motion.div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur-xl rounded-2xl px-6 py-4 border border-border shadow-xl"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="font-heading text-lg font-bold text-gradient-brand text-center">
                  Concepto {site.concept}
                </p>
                <p className="text-xs text-muted-foreground text-center mt-1">
                  Hacerte feliz es nuestro rollo 🤙
                </p>
              </motion.div>
            </motion.div>

            {/* Right: text + 3 bullets */}
            <div>
              <SectionTitle
                label="Nuestra Vibra"
                title={`La experiencia ${site.concept}`}
                description={site.about}
                gradient="brand"
                align="left"
              />

              <motion.div
                className="space-y-6 mt-2"
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                {buenRolloFeatures.map((feat) => (
                  <motion.div
                    key={feat.title}
                    variants={fadeUp}
                    className="flex items-start gap-5 group"
                  >
                    <div className={`shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${feat.accent} p-[1px]`}>
                      <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                        <feat.icon className="w-6 h-6 text-foreground group-hover:text-white transition-colors duration-300" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-heading text-lg font-semibold">{feat.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed mt-1">
                        {feat.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      <Container><Divider spacing="lg" /></Container>

      {/* ═══════════════════════════════════════════════════
          SECTION 4: SEDES — horizontal scroll cards
         ═══════════════════════════════════════════════════ */}
      <section className="section-padding">
        <Container>
          <SectionTitle
            label="Estamos cerca"
            title="Nuestras Sedes"
            description={`${locations.length} ciudades, 1 solo sabor. Encuentra tu Sushi&Cebiches.`}
            gradient="brand"
          />
        </Container>

        {/* Horizontal scrollable cards */}
        <div className="relative">
          <div className="flex gap-5 overflow-x-auto px-5 sm:px-8 lg:px-12 pb-4 scrollbar-hide snap-x snap-mandatory">
            {locations.map((sede, i) => (
              <motion.div
                key={sede.id}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="shrink-0 w-[300px] sm:w-[340px] snap-start"
              >
                <Link href={`/sedes#${sede.id}`}>
                  <GlassCard interactive className="h-full group">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-heading text-xl font-bold group-hover:text-citrus transition-colors">
                            {sede.city}
                          </h3>
                          {sede.isNew && (
                            <span className="text-[10px] font-bold uppercase tracking-widest text-mint bg-mint/10 px-2 py-0.5 rounded-full">
                              Nueva
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{sede.state}</p>
                      </div>
                      <MapPin className="w-5 h-5 text-citrus shrink-0" />
                    </div>

                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-citrus" />
                        {sede.hours.weekdays}
                      </p>
                      <p className="text-xs leading-relaxed line-clamp-2">{sede.address}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {sede.features.slice(0, 3).map((f) => (
                        <span key={f} className="text-[10px] text-muted-foreground bg-white/5 px-2 py-0.5 rounded-full">
                          {f}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1 mt-4 text-xs text-citrus font-medium">
                      Ver sede <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>
          {/* Fade edges */}
          <div className="absolute top-0 right-0 bottom-4 w-16 bg-gradient-to-l from-background to-transparent pointer-events-none" />
        </div>

        <Container>
          <div className="text-center mt-8">
            <PrimaryCTA variant="outline" href="/sedes" withArrow>
              Ver todas las sedes
            </PrimaryCTA>
          </div>
        </Container>
      </section>

      <Container><Divider spacing="lg" /></Container>

      {/* ═══════════════════════════════════════════════════
          SECTION 5: PROMO — cinematic block $9.99
         ═══════════════════════════════════════════════════ */}
      <section className="section-padding">
        <Container size="lg">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl ring-1 ring-citrus/20"
          >
            {/* BG image */}
            <div className="absolute inset-0">
              <Image
                src="/images/563045067_18528305518039841_2187872881167480134_n.jpg"
                alt="Tempura shrimp"
                fill
                className="object-cover opacity-30"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/60" />
            </div>

            <div className="relative px-8 py-14 md:px-16 md:py-20">
              <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <PartyPopper className="w-8 h-8 text-citrus" />
                    </motion.div>
                    <TagPill variant="aji" size="md">⭐ Promo del día</TagPill>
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

                  <div className="mt-5 space-y-1.5">
                    {featuredPromo.includes.map((item) => (
                      <p key={item} className="flex items-center gap-2 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-citrus" /> {item}
                      </p>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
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

                {/* Promo food image */}
                <div className="relative w-full max-w-sm aspect-square shrink-0">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-citrus/20 to-aji/10 blur-2xl" />
                  <Image
                    src="/images/622031426_18549244270039841_8001660218668777953_n.jpg"
                    alt="Sushi platter"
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

      {/* ═══════════════════════════════════════════════════
          SECTION 6: GALLERY PREVIEW — mosaic grid
         ═══════════════════════════════════════════════════ */}
      <section className="section-padding">
        <Container>
          <SectionTitle
            label="Nuestra vibra"
            title="Galería"
            description={`Cada imagen cuenta una historia de sabor, frescura y ${site.concept}.`}
            gradient="brand"
          />

          <motion.div
            className="grid grid-cols-4 gap-2 md:gap-3 auto-rows-[140px] md:auto-rows-[180px]"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
          >
            {galleryPreviewImages.map((img, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className={`relative rounded-xl md:rounded-2xl overflow-hidden group cursor-pointer ring-1 ring-white/5 ${img.span}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <PrimaryCTA variant="outline" href="/galeria" withArrow>
              Ver galería completa
            </PrimaryCTA>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════
          FINAL CTA
         ═══════════════════════════════════════════════════ */}
      <section className="section-padding">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-citrus font-semibold mb-4">
              ¿Listo para probar?
            </p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold">
              Tu pedido está a un{" "}
              <span className="text-gradient-brand">mensaje</span> de distancia
            </h2>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto">
              Escríbenos por WhatsApp y recibe tu pedido en minutos.{" "}
              {site.concept} guaranteed 🤙
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <PrimaryCTA
                size="lg"
                variant="citrus"
                withArrow
                href={whatsappLink(site.whatsappMessages.menu)}
              >
                Pedir por WhatsApp
              </PrimaryCTA>
              <PrimaryCTA size="lg" variant="outline" href="/menu">
                Explorar menú
              </PrimaryCTA>
            </div>
          </motion.div>
        </Container>
      </section>
    </main>
  );
}
