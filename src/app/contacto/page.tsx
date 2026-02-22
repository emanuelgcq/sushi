"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { GlassCard } from "@/components/ui/glass-card";
import { PrimaryCTA } from "@/components/ui/primary-cta";
import { Divider } from "@/components/ui/divider";
import { locations } from "@/content/locations";
import { site, whatsappLink } from "@/content/site";
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Send,
    CheckCircle2,
    Instagram,
    MessageCircle,
} from "lucide-react";

export default function ContactoPage() {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        sede: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <main className="relative overflow-hidden">
            <div className="fixed inset-0 -z-10 pointer-events-none">
                <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-citrus/[0.02] blur-[120px]" />
                <div className="absolute bottom-[20%] right-[-5%] w-[30vw] h-[30vw] rounded-full bg-mint/[0.02] blur-[100px]" />
            </div>

            <section className="pt-28 md:pt-36 pb-4">
                <Container>
                    <SectionTitle label="Hablemos" title="Contacto" description="¿Tienes preguntas, quieres reservar o hacer un pedido especial? Estamos aquí para ti." gradient="citrus" />
                </Container>
            </section>

            <section className="section-padding pt-8">
                <Container>
                    <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
                        {/* Left: WhatsApp + info */}
                        <div className="lg:col-span-2 space-y-6">
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
                                <GlassCard intensity="medium" className="text-center">
                                    <div className="w-16 h-16 mx-auto rounded-2xl bg-[#25D366]/10 flex items-center justify-center mb-4">
                                        <svg viewBox="0 0 24 24" className="w-9 h-9 fill-[#25D366]">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                    </div>
                                    <h3 className="font-heading text-xl font-bold mb-2">WhatsApp Directo</h3>
                                    <p className="text-sm text-muted-foreground mb-5">
                                        La forma más rápida de pedir, reservar o preguntar. Respondemos en minutos.
                                    </p>
                                    <PrimaryCTA size="lg" variant="citrus" withArrow href={whatsappLink()} className="w-full justify-center">
                                        Abrir WhatsApp
                                    </PrimaryCTA>
                                </GlassCard>
                            </motion.div>

                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                                <GlassCard>
                                    <h3 className="font-heading text-lg font-semibold mb-4">Información</h3>
                                    <ul className="space-y-4">
                                        <li>
                                            <a href={`tel:${site.contact.phoneDisplay.replace(/\s|-/g, "")}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-citrus transition-colors">
                                                <Phone className="w-4 h-4 text-citrus" />
                                                {site.contact.phoneDisplay}
                                            </a>
                                        </li>
                                        <li>
                                            <a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-citrus transition-colors">
                                                <Mail className="w-4 h-4 text-citrus" />
                                                {site.contact.email}
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-3 text-sm text-muted-foreground">
                                            <Clock className="w-4 h-4 text-citrus" />
                                            {site.generalHours}
                                        </li>
                                        <li className="flex items-center gap-3 text-sm text-muted-foreground">
                                            <MapPin className="w-4 h-4 text-citrus" />
                                            {locations.length} sedes en Venezuela
                                        </li>
                                    </ul>

                                    <Divider spacing="sm" />

                                    <h4 className="text-sm font-semibold mb-3">Síguenos</h4>
                                    <div className="flex gap-3">
                                        {site.social.instagram && (
                                            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-citrus/10 hover:text-citrus transition-all text-sm">
                                                <Instagram className="w-4 h-4" /> Instagram
                                            </a>
                                        )}
                                        {site.social.tiktok && (
                                            <a href={site.social.tiktok} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-citrus/10 hover:text-citrus transition-all text-sm">
                                                <MessageCircle className="w-4 h-4" /> TikTok
                                            </a>
                                        )}
                                    </div>
                                </GlassCard>
                            </motion.div>
                        </div>

                        {/* Right: form */}
                        <motion.div className="lg:col-span-3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.15 }}>
                            <GlassCard intensity="medium">
                                <h3 className="font-heading text-2xl font-bold mb-2">Escríbenos</h3>
                                <p className="text-sm text-muted-foreground mb-6">Para eventos privados, catering, franquicias o cualquier consulta especial.</p>

                                {submitted ? (
                                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-12 text-center">
                                        <CheckCircle2 className="w-16 h-16 text-mint mb-4" />
                                        <h4 className="font-heading text-xl font-semibold">¡Mensaje enviado!</h4>
                                        <p className="text-sm text-muted-foreground mt-2">Te responderemos lo antes posible. ¡Gracias por tu interés! 🍣</p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label htmlFor="name" className="block text-sm font-medium mb-2">Nombre *</label>
                                                <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-citrus/50 focus:border-citrus/50 transition-all" placeholder="Tu nombre" />
                                            </div>
                                            <div>
                                                <label htmlFor="email" className="block text-sm font-medium mb-2">Email *</label>
                                                <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-citrus/50 focus:border-citrus/50 transition-all" placeholder="tu@email.com" />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label htmlFor="phone" className="block text-sm font-medium mb-2">Teléfono</label>
                                                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-citrus/50 focus:border-citrus/50 transition-all" placeholder="+58 XXX-XXX-XXXX" />
                                            </div>
                                            <div>
                                                <label htmlFor="sede" className="block text-sm font-medium mb-2">Sede</label>
                                                <select id="sede" name="sede" value={formData.sede} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-citrus/50 focus:border-citrus/50 transition-all">
                                                    <option value="" className="bg-background">Selecciona una sede</option>
                                                    {locations.map((loc) => (
                                                        <option key={loc.id} value={loc.id} className="bg-background">{loc.city}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="message" className="block text-sm font-medium mb-2">Mensaje *</label>
                                            <textarea id="message" name="message" required rows={5} value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-citrus/50 focus:border-citrus/50 transition-all resize-none" placeholder="¿En qué podemos ayudarte?" />
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <button type="submit" className="inline-flex items-center gap-2 px-7 py-3.5 bg-citrus text-primary-foreground font-medium rounded-xl hover:shadow-[0_0_24px_oklch(0.82_0.165_85_/_30%)] transition-all duration-300 cursor-pointer">
                                                <Send className="w-4 h-4" /> Enviar mensaje
                                            </button>
                                            <p className="text-xs text-muted-foreground">O escríbenos directamente por WhatsApp ↗</p>
                                        </div>
                                    </form>
                                )}
                            </GlassCard>
                        </motion.div>
                    </div>
                </Container>
            </section>
        </main>
    );
}
