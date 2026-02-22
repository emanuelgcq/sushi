// ─────────────────────────────────────────────────────
// 🎉 PROMOS — Edita aquí las promociones activas
// Para quitar una promo, coméntala o bórrala del array.
// ─────────────────────────────────────────────────────

export interface Promo {
    id: string;
    title: string;
    description: string;
    /** Icono: nombre de lucide-react icon (Clock, Gift, Users, etc.) */
    icon: string;
    /** Texto del badge/tag */
    tag: string;
    /** Color del tag: "citrus" | "mint" | "aji" | "ocean" */
    tagColor: "citrus" | "mint" | "aji" | "ocean";
    /** Vigencia o condiciones */
    validUntil: string;
}

export interface FeaturedPromo {
    /** Título grande */
    title: string;
    /** Subtítulo con gradiente */
    titleAccent: string;
    /** Precio promocional */
    price: number;
    /** Precio original tachado */
    originalPrice?: number;
    /** Qué incluye (lista de bullets) */
    includes: string[];
    /** Condiciones / horario */
    conditions: string;
    /** Imagen de fondo (ruta en /public/) */
    image: string;
    /** Mensaje de WhatsApp al pedir */
    whatsappMessage: string;
}

// ═══════════════════════════════════════
//  ⭐ PROMO DESTACADA (hero grande)
// ═══════════════════════════════════════
export const featuredPromo: FeaturedPromo = {
    title: "Platos Seleccionados",
    titleAccent: "con Bebida",
    price: 9.99,
    originalPrice: 16.99,
    includes: [
        "Platos seleccionados a elección",
        "Bebida incluida",
    ],
    conditions: "Lunes a viernes · 11:30 AM – 3:00 PM · Todas las sedes",
    image: "/images/562135576_18528305539039841_7160810043849719899_n.jpg",
    whatsappMessage: "Hola quiero los platos seleccionados $9.99 🍣",
};

// ═══════════════════════════════════════
//  🎉 OTRAS PROMOS
// ═══════════════════════════════════════
export const promos: Promo[] = [
    {
        id: "happy-hour",
        title: "Happy Hour Nikkei",
        description:
            "De martes a jueves de 5:00 a 7:00 PM. 2x1 en chilcanos y pisco sours. Porque el #BuenRollo se celebra entre semana también.",
        icon: "Clock",
        tag: "2x1 Cócteles",
        tagColor: "citrus",
        validUntil: "Válido hasta nuevo aviso",
    },
    {
        id: "cumple",
        title: "Cumpleaños #BuenRollo",
        description:
            "¿Es tu cumple? Te regalamos un roll de cumple + postre especial. Solo muestra tu cédula en el restaurante. ¡Feliz día!",
        icon: "Gift",
        tag: "Regalo",
        tagColor: "mint",
        validUntil: "Permanente",
    },
    {
        id: "combo-squad",
        title: "Squad Deal (4 personas)",
        description:
            "Party Box S + 4 bebidas + postre para compartir por solo $59.99. Perfecto para la salida con tus panas.",
        icon: "Users",
        tag: "$59.99",
        tagColor: "ocean",
        validUntil: "Viernes y sábados",
    },
    {
        id: "martes-nikkei",
        title: "Martes Nikkei",
        description:
            "Todos los martes 30% OFF en cebiches y tiraditos. El mejor día para probar las recetas de nuestro chef.",
        icon: "CalendarDays",
        tag: "30% OFF",
        tagColor: "aji",
        validUntil: "Cada martes",
    },
    {
        id: "delivery-free",
        title: "Delivery Gratis",
        description:
            "En pedidos mayores a $25 por WhatsApp. Aplica para todas las sedes. ¡Tu comida favorita sin costo extra!",
        icon: "Pizza",
        tag: "Free Delivery",
        tagColor: "mint",
        validUntil: "Pedidos +$25",
    },
    {
        id: "first-order",
        title: "Primera Compra",
        description:
            "15% de descuento en tu primer pedido por WhatsApp. Usa el código BUENROLLO15 al pedir.",
        icon: "Percent",
        tag: "15% OFF",
        tagColor: "citrus",
        validUntil: "Solo primer pedido",
    },
];
