// ─────────────────────────────────────────────────────
// 📍 SEDES — Edita aquí la info de cada sede
// Para agregar una sede nueva, copia un bloque y edita.
// ─────────────────────────────────────────────────────

export interface Location {
    id: string;
    city: string;
    /** Nombre completo del local */
    name: string;
    /** Dirección completa (editable) */
    address: string;
    /** Teléfono local visible */
    phoneDisplay: string;
    /** WhatsApp de la sede (formato internacional sin +). Si vacío, usa el global de site.ts */
    whatsapp?: string;
    /** Horarios */
    hours: {
        weekdays: string;
        weekends: string;
    };
    /** Coordenadas para Google Maps link */
    coordinates: { lat: number; lng: number };
    /** URL de iframe para mapa embebido (OpenStreetMap o Google Maps embed) */
    mapEmbed: string;
    /** Características del local */
    features: string[];
    /** ¿Es una sede nueva? Muestra badge "Nueva" */
    isNew?: boolean;
    /** Estado de la sede (por defecto: "estado" del estado venezolano) */
    state?: string;
}

export const locations: Location[] = [
    {
        id: "barquisimeto",
        city: "Barquisimeto",
        state: "Lara",
        name: "Sushi&Cebiches — Barquisimeto",
        address: "C. Los Cedros, Barquisimeto 3001, Lara, Venezuela",
        phoneDisplay: "+58 412-083-0362",
        whatsapp: "",
        hours: {
            weekdays: "11:30 AM – 10:00 PM",
            weekends: "12:00 PM – 11:00 PM",
        },
        coordinates: { lat: 10.0685734, lng: -69.29424 },
        mapEmbed:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1231!2d-69.29424!3d10.0685734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e87675a647ecfc9%3A0x4a0c294dc02f421f!2sSushi%20%26%20Cebiches%20Barquisimeto!5e0!3m2!1ses!2sve!4v1",
        features: ["Delivery", "Take Away"],
    },
    {
        id: "san-cristobal",
        city: "San Cristóbal",
        state: "Táchira",
        name: "Sushi&Cebiches — San Cristóbal",
        address: "San Cristóbal 5001, Táchira, Venezuela",
        phoneDisplay: "+58 412-083-0362",
        whatsapp: "",
        hours: {
            weekdays: "12:00 PM – 10:00 PM",
            weekends: "12:00 PM – 11:00 PM",
        },
        coordinates: { lat: 7.7667, lng: -72.225 },
        mapEmbed:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1231!2d-72.225!3d7.7667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e666d0039823c8d%3A0xf5ae39269bf6d280!2sSushi%20%26%20Cebiches%20San%20Crist%C3%B3bal!5e0!3m2!1ses!2sve!4v1",
        features: ["Delivery", "Take Away", "Eventos"],
        isNew: true,
    },
    {
        id: "caracas",
        city: "Caracas",
        state: "Miranda",
        name: "Sushi&Cebiches — Los Palos Grandes",
        address: "Avenida 4, con 4ta Transversal, Los Palos Grandes, Caracas 1060, Miranda, Venezuela",
        phoneDisplay: "+58 412-083-0362",
        whatsapp: "",
        hours: {
            weekdays: "11:00 AM – 11:00 PM",
            weekends: "12:00 PM – 12:00 AM",
        },
        coordinates: { lat: 10.4806, lng: -66.8561 },
        mapEmbed:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1231!2d-66.8561!3d10.4806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c2a594572df5175%3A0x25eb37ceef460f0c!2sSushi%20Cebiches%20Los%20Palos%20Grandes!5e0!3m2!1ses!2sve!4v1",
        features: ["Terraza", "Barra de Cócteles", "Delivery", "Parking"],
    },
    {
        id: "lecheria",
        city: "Lechería",
        state: "Anzoátegui",
        name: "Sushi&Cebiches — Lechería",
        address: "Av. Principal de Lechería, Local Las Gaviotas 14 y 15, Lechería 6016, Anzoátegui, Venezuela",
        phoneDisplay: "+58 412-083-0362",
        whatsapp: "",
        hours: {
            weekdays: "12:00 PM – 10:00 PM",
            weekends: "11:00 AM – 11:00 PM",
        },
        coordinates: { lat: 10.1833, lng: -64.6833 },
        mapEmbed:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1231!2d-64.6833!3d10.1833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c2d75e8662cc779%3A0xf1ab43f0b814e56a!2sSushi%26Cebiches%20Lecheria!5e0!3m2!1ses!2sve!4v1",
        features: ["Vista al Mar", "Terraza", "Delivery"],
    },
    {
        id: "maracay",
        city: "Maracay",
        state: "Aragua",
        name: "Sushi&Cebiches — Las Delicias (Círculo Militar)",
        address: "Las Delicias, Maracay 2103, Aragua, Venezuela",
        phoneDisplay: "+58 412-083-0362",
        whatsapp: "",
        hours: {
            weekdays: "11:30 AM – 10:00 PM",
            weekends: "12:00 PM – 11:00 PM",
        },
        coordinates: { lat: 10.2722652, lng: -67.5834935 },
        mapEmbed:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1230!2d-67.5834935!3d10.2722652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e803b5c3616f6f1%3A0x3936f349badd950f!2sSushi%20%26%20Cebiches%20Las%20Delicias%20(C%C3%ADrculo%20Militar)!5e0!3m2!1ses!2sve!4v1",
        features: ["Parking", "Terraza", "Delivery", "Take Away"],
        isNew: true,
    },
    {
        id: "valencia",
        city: "Valencia",
        state: "Carabobo",
        name: "Sushi&Cebiches — Valencia",
        address: "Urb., Valencia 2001, Carabobo, Venezuela",
        phoneDisplay: "+58 412-083-0362",
        whatsapp: "",
        hours: {
            weekdays: "11:30 AM – 10:00 PM",
            weekends: "12:00 PM – 11:00 PM",
        },
        coordinates: { lat: 10.2127621, lng: -68.0115972 },
        mapEmbed:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1232!2d-68.0115972!3d10.2127621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e805d9a7c565b41%3A0xe558bae775399ce7!2sSushi%20%26%20Cebiches.%20Valencia!5e0!3m2!1ses!2sve!4v1",
        features: ["Parking", "Delivery", "Take Away", "Kids Friendly"],
        isNew: true,
    },
];
