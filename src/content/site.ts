// ─────────────────────────────────────────────────────
// 🍣 SITE CONFIG — Edita aquí la info global del sitio
// ─────────────────────────────────────────────────────

export const site = {
    /** Nombre de la marca */
    name: "Sushi&Cebiches",

    /** Tagline principal */
    slogan: "Fusión nikkei premium",

    /** Concepto / hashtag */
    concept: "#BuenRollo",

    /** Descripción corta para SEO y hero */
    description:
        "Fusión japonesa-peruana con vibra premium y concepto #BuenRollo. Sushi, cebiches y coctelería de autor en un ambiente joven y sofisticado.",

    /** Descripción larga para la sección "about" */
    about:
        "Somos la fusión que necesitabas. Japón + Perú + Venezuela = pura magia. Más que un restaurante — una experiencia para conectar, disfrutar y vibrar.",

    /** Horario general (se puede detallar por sede en locations.ts) */
    generalHours: "Lun–Dom: 11:30 AM – 11:00 PM",

    /** Contacto principal */
    contact: {
        /** Número de WhatsApp para pedidos (sin +, formato internacional) */
        whatsapp: "584120830362",
        /** Número local visible */
        phoneDisplay: "+58 412-083-0362",
        /** Email */
        email: "hola@sushiycebiches.com",
    },

    /** Mensaje predeterminado de WhatsApp */
    whatsappMessages: {
        default: "Hola Sushi&Cebiches 🍣 Quiero hacer un pedido",
        menu: "Hola quiero pedir 🍣",
        promo: "Hola quiero info sobre promos 🎉",
        lunch: "Hola quiero los platos seleccionados $9.99 🍣",
        reservation: "Hola quiero reservar una mesa 🍽️",
    },

    /** Redes sociales (dejar vacío para ocultar) */
    social: {
        instagram: "https://instagram.com/sushiycebiches",
        facebook: "https://facebook.com/sushiycebiches",
        tiktok: "https://tiktok.com/@sushiycebiches",
        twitter: "", // dejar vacío si no aplica
        youtube: "",
    },

    /** Navegación principal */
    nav: [
        { href: "/", label: "Inicio" },
        { href: "/menu", label: "Menú" },
        { href: "/sedes", label: "Sedes" },
        { href: "/promos", label: "Promos" },
        { href: "/galeria", label: "Galería" },
        { href: "/contacto", label: "Contacto" },
    ],

    /** Footer: columnas de links */
    footerLinks: [
        {
            title: "Menú",
            links: [
                { label: "Rolls", href: "/menu#rolls" },
                { label: "Cebiches", href: "/menu#cebiches" },
                { label: "Bowls", href: "/menu#bowls" },
                { label: "Combos & Party", href: "/menu#combos" },
                { label: "Bebidas", href: "/menu#bebidas" },
            ],
        },
        {
            title: "Nosotros",
            links: [
                { label: "Sedes", href: "/sedes" },
                { label: "Promos", href: "/promos" },
                { label: "Galería", href: "/galeria" },
                { label: "Contacto", href: "/contacto" },
            ],
        },
    ],

    /** SEO — Open Graph */
    seo: {
        locale: "es_VE",
        siteName: "Sushi&Cebiches",
        keywords: [
            "sushi",
            "cebiche",
            "nikkei",
            "fusión",
            "restaurante premium",
            "buen rollo",
            "Venezuela",
            "delivery",
        ],
    },
} as const;

// ─── Helpers ───

/** Genera un link de WhatsApp con mensaje pre-escrito */
export function whatsappLink(
    message?: string,
    phone?: string
): string {
    const num = phone ?? site.contact.whatsapp;
    const msg = encodeURIComponent(message ?? site.whatsappMessages.default);
    return `https://wa.me/${num}?text=${msg}`;
}

/** Genera un link de WhatsApp para una sede específica */
export function whatsappLinkForLocation(
    city: string,
    phone?: string
): string {
    const num = phone ?? site.contact.whatsapp;
    const msg = encodeURIComponent(`Hola Sushi&Cebiches ${city} 🍣`);
    return `https://wa.me/${num}?text=${msg}`;
}
