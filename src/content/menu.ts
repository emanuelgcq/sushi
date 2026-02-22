// ─────────────────────────────────────────────────────
// 🍣 MENÚ — Edita aquí los platos y categorías
// Para agregar un plato, agrega un objeto al array items.
// Para agregar una categoría, agrega un bloque nuevo.
// ─────────────────────────────────────────────────────

export interface MenuItem {
    id: string;
    name: string;
    description: string;
    /** Precio en USD. Si undefined, no se muestra precio. */
    price?: number;
    /** Ruta a imagen en /public/images (opcional) */
    image?: string;
    /** Tags visibles (ej: "Fusión", "Premium") */
    tags?: string[];
    /** Badges especiales */
    isNew?: boolean;
    isSpicy?: boolean;
    isPopular?: boolean;
}

export interface MenuCategory {
    id: string;
    name: string;
    emoji: string;
    description: string;
    items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
    // ═══════════════════════════════════════
    //  🍣 ROLLS
    // ═══════════════════════════════════════
    {
        id: "rolls",
        name: "Rolls",
        emoji: "🍣",
        description: "Rolls de autor con la frescura del Pacífico y el arte japonés.",
        items: [
            {
                id: "roll-nikkei",
                name: "Roll Nikkei",
                description: "Salmón flambeado, queso crema, aguacate, topping de ají amarillo y cebollín.",
                price: 14.99,
                image: "/images/528049639_18514656415039841_8733125486886269754_n.jpg",
                tags: ["Signature", "Top Seller"],
                isPopular: true,
            },
            {
                id: "roll-buen-rollo",
                name: "Roll #BuenRollo",
                description: "Langostino tempura, mango, queso crema, cubierto de salmón con salsa de maracuyá.",
                price: 16.99,
                tags: ["Nuevo", "Premium"],
                isNew: true,
            },
            {
                id: "roll-lima",
                name: "Roll Lima Criolla",
                description: "Atún fresco, cebolla morada encurtida, ají limo, leche de tigre gel.",
                price: 15.99,
                tags: ["Fusión"],
                isSpicy: true,
            },
            {
                id: "roll-dragon",
                name: "Dragon Roll",
                description: "Langostino tempura, pepino, cubierto de aguacate y anguila con salsa teriyaki.",
                price: 17.99,
                tags: ["Clásico"],
                isPopular: true,
            },
            {
                id: "roll-tropical",
                name: "Roll Tropical",
                description: "Salmón, queso crema, plátano maduro frito, cubierto de camarón y salsa de coco.",
                price: 15.99,
                tags: ["Fusión"],
            },
            {
                id: "roll-huancaina",
                name: "Roll Huancaína",
                description: "Pollo crispy, queso crema, aguacate, bañado en salsa huancaína artesanal.",
                price: 13.99,
                tags: ["Regional"],
                isPopular: true,
            },
        ],
    },

    // ═══════════════════════════════════════
    //  🍋 CEBICHES
    // ═══════════════════════════════════════
    {
        id: "cebiches",
        name: "Cebiches",
        emoji: "🍋",
        description: "Cebiches con leche de tigre artesanal y el toque peruano que nos define.",
        items: [
            {
                id: "cebiche-clasico",
                name: "Cebiche Clásico",
                description: "Corvina fresca, ají limo, cebolla morada, choclo, camote y leche de tigre.",
                price: 12.99,
                image: "/images/631943026_18554603155039841_4224514053922875698_n.jpg",
                tags: ["Tradicional"],
                isPopular: true,
            },
            {
                id: "cebiche-nikkei",
                name: "Cebiche Nikkei",
                description: "Atún y salmón marinados en ponzu, sésamo tostado, aguacate y crujiente de wonton.",
                price: 15.99,
                tags: ["Signature", "Fusión"],
                isNew: true,
            },
            {
                id: "cebiche-mixto",
                name: "Cebiche Mixto",
                description: "Corvina, pulpo, langostinos y calamares con leche de tigre clásica.",
                price: 16.99,
                tags: ["Mariscos"],
            },
            {
                id: "tiradito-trufa",
                name: "Tiradito de Trufa",
                description: "Láminas de atún rojo con aceite de trufa, ponzu y hojuelas de ají.",
                price: 18.99,
                tags: ["Premium"],
                isNew: true,
            },
            {
                id: "cebiche-tropical",
                name: "Cebiche Tropical",
                description: "Corvina con mango, maracuyá, ají dulce y chips de plátano.",
                price: 13.99,
                tags: ["Fresco"],
            },
        ],
    },

    // ═══════════════════════════════════════
    //  🥗 BOWLS
    // ═══════════════════════════════════════
    {
        id: "bowls",
        name: "Bowls",
        emoji: "🥗",
        description: "Bowls balanceados que combinan proteínas frescas con bases saludables.",
        items: [
            {
                id: "poke-salmon",
                name: "Poke de Salmón",
                description: "Arroz sushi, salmón fresco, aguacate, edamame, mango, salsa ponzu y sésamo.",
                price: 13.99,
                image: "/images/561643642_18528305566039841_3483097904639501653_n.jpg",
                tags: ["Saludable"],
                isPopular: true,
            },
            {
                id: "poke-atun",
                name: "Poke de Atún",
                description: "Base de arroz, atún marinado en soya, pepino, zanahoria, kimchi y mayo spicy.",
                price: 14.99,
                tags: ["Spicy"],
                isSpicy: true,
            },
            {
                id: "chirashi",
                name: "Chirashi Bowl",
                description: "Arroz sushi con variedad de sashimi (salmón, atún, pulpo), tobiko y wasabi.",
                price: 18.99,
                tags: ["Premium"],
            },
            {
                id: "buddha-bowl",
                name: "Buddha Bowl Veggie",
                description: "Quinoa, tofu teriyaki, aguacate, hummus, vegetales asados y aderezo de tahini.",
                price: 11.99,
                tags: ["Vegano", "Saludable"],
            },
        ],
    },

    // ═══════════════════════════════════════
    //  🥬 ENSALADAS
    // ═══════════════════════════════════════
    {
        id: "ensaladas",
        name: "Ensaladas",
        emoji: "🥬",
        description: "Frescura y sabor en cada hoja, con aderezos de la casa.",
        items: [
            {
                id: "ensalada-nikkei",
                name: "Ensalada Nikkei",
                description: "Mix de verdes, salmón tataki, aguacate, mango, crocante de wonton y aderezo de sésamo.",
                price: 12.99,
                tags: ["Fusión"],
                isPopular: true,
            },
            {
                id: "ensalada-mar",
                name: "Ensalada del Mar",
                description: "Lechuga romana, langostinos al grill, tomate cherry, pepino y aderezo cítrico.",
                price: 11.99,
                tags: ["Ligera"],
            },
            {
                id: "ensalada-kale",
                name: "Kale Power",
                description: "Kale masajeado, quinoa, aguacate, nueces, arándanos y vinagreta de yuzu.",
                price: 10.99,
                tags: ["Vegano", "Superfood"],
            },
        ],
    },

    // ═══════════════════════════════════════
    //  🎉 COMBOS & PARTY
    // ═══════════════════════════════════════
    {
        id: "combos",
        name: "Combos & Party",
        emoji: "🎉",
        description: "Combos, barcos y party boxes ideales para compartir con tu squad.",
        items: [
            {
                id: "barco-love",
                name: "Barco Love (2 personas)",
                description: "20 piezas variadas de rolls + 2 cebiches individuales + 2 bebidas.",
                price: 39.99,
                tags: ["Para 2", "Deals"],
                isPopular: true,
            },
            {
                id: "party-box-s",
                name: "Party Box S (4-6 pax)",
                description: "40 piezas de rolls variados + 2 cebiches + edamame + gyozas.",
                price: 69.99,
                tags: ["Compartir"],
            },
            {
                id: "party-box-l",
                name: "Party Box L (8-10 pax)",
                description: "80 piezas de rolls + 4 cebiches + 2 bowls + gyozas + tempura de vegetal.",
                price: 129.99,
                tags: ["Fiesta", "Best Value"],
                isNew: true,
            },
            {
                id: "combo-almuerzo",
                name: "Combo Almuerzo",
                description: "Platos seleccionados + bebida del día. ¡Tu almuerzo perfecto!",
                price: 9.99,
                tags: ["Oferta", "Almuerzo"],
                isPopular: true,
            },
            {
                id: "combo-duo",
                name: "Combo Dúo",
                description: "2 rolls de 8 piezas + 1 cebiche para compartir + 2 bebidas.",
                price: 29.99,
                tags: ["Para 2"],
            },
        ],
    },

    // ═══════════════════════════════════════
    //  🍹 BEBIDAS
    // ═══════════════════════════════════════
    {
        id: "bebidas",
        name: "Bebidas",
        emoji: "🍹",
        description: "Coctelería de autor y bebidas refrescantes para acompañar tu comida.",
        items: [
            {
                id: "chilcano-maracuya",
                name: "Chilcano de Maracuyá",
                description: "Pisco, maracuyá fresca, ginger ale, lima y hierbabuena.",
                price: 8.99,
                tags: ["Cóctel", "Signature"],
                isPopular: true,
            },
            {
                id: "pisco-sour",
                name: "Pisco Sour Nikkei",
                description: "Pisco, limón, jarabe, clara de huevo, amargo de angostura y yuzu.",
                price: 9.99,
                tags: ["Cóctel", "Fusión"],
            },
            {
                id: "limonada-hierba-buena",
                name: "Limonada de Hierbabuena",
                description: "Limón fresco, hierbabuena, toque de jengibre y miel artesanal.",
                price: 4.99,
                tags: ["Sin Alcohol", "Refrescante"],
            },
            {
                id: "chicha-morada",
                name: "Chicha Morada",
                description: "Maíz morado, canela, clavo, piña y lima. Receta tradicional peruana.",
                price: 3.99,
                tags: ["Sin Alcohol", "Tradicional"],
                isPopular: true,
            },
            {
                id: "sake-premium",
                name: "Sake Premium Frío",
                description: "Sake junmai daiginjo servido frío. Suave y aromático.",
                price: 12.99,
                tags: ["Japonés", "Premium"],
            },
        ],
    },
];

// ─── Helpers ───

/** Obtener platos estrella (populares, con imagen) para el Home */
export function getStarDishes(): MenuItem[] {
    return menuCategories
        .flatMap((cat) => cat.items)
        .filter((item) => item.isPopular && item.image);
}
