import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { site } from "@/content/site";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    Instagram,
    Facebook,
} from "lucide-react";

export function Footer() {
    return (
        <footer className="relative border-t border-border bg-background/50">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-citrus/30 to-transparent" />

            <Container className="py-16 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {/* Brand column */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-flex items-center group">
                            <Image
                                src="/images/logo.png"
                                alt="Sushi & Cebiches"
                                width={160}
                                height={56}
                                className="h-14 w-auto transition-transform duration-300 group-hover:scale-105"
                            />
                        </Link>
                        <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
                            {site.slogan}. {site.about.split(".")[0]}.
                            Concepto {site.concept} 🤙
                        </p>

                        {/* Social icons — only render if URL exists */}
                        <div className="flex items-center gap-3 mt-6">
                            {site.social.instagram && (
                                <a
                                    href={site.social.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 rounded-xl bg-white/5 hover:bg-citrus/10 hover:text-citrus transition-all duration-200"
                                    aria-label="Instagram"
                                >
                                    <Instagram className="w-5 h-5" />
                                </a>
                            )}
                            {site.social.facebook && (
                                <a
                                    href={site.social.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 rounded-xl bg-white/5 hover:bg-citrus/10 hover:text-citrus transition-all duration-200"
                                    aria-label="Facebook"
                                >
                                    <Facebook className="w-5 h-5" />
                                </a>
                            )}
                            {site.social.tiktok && (
                                <a
                                    href={site.social.tiktok}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 rounded-xl bg-white/5 hover:bg-citrus/10 hover:text-citrus transition-all duration-200"
                                    aria-label="TikTok"
                                >
                                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                                        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.73A8.19 8.19 0 0019.59 10V6.69z" />
                                    </svg>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Link columns — reads from site.footerLinks */}
                    {site.footerLinks.map((group) => (
                        <div key={group.title}>
                            <h4 className="font-heading text-base font-semibold mb-5">
                                {group.title}
                            </h4>
                            <ul className="space-y-3">
                                {group.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-muted-foreground hover:text-citrus transition-colors duration-200"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Contact column — reads from site.contact */}
                    <div>
                        <h4 className="font-heading text-base font-semibold mb-5">
                            Contacto
                        </h4>
                        <ul className="space-y-4">
                            <li>
                                <a
                                    href={`tel:${site.contact.phoneDisplay.replace(/\s|-/g, "")}`}
                                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-citrus transition-colors"
                                >
                                    <Phone className="w-4 h-4 shrink-0" />
                                    {site.contact.phoneDisplay}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`mailto:${site.contact.email}`}
                                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-citrus transition-colors"
                                >
                                    <Mail className="w-4 h-4 shrink-0" />
                                    {site.contact.email}
                                </a>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Clock className="w-4 h-4 shrink-0" />
                                {site.generalHours}
                            </li>
                            <li className="flex items-start gap-3 text-sm text-muted-foreground">
                                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                                5 sedes en Venezuela
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-muted-foreground">
                        © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Hecho con 🍣 y mucho <span className="text-citrus">{site.concept}</span>
                    </p>
                </div>
            </Container>
        </footer>
    );
}
