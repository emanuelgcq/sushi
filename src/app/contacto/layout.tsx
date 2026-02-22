import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contacto",
    description:
        "Contáctanos por WhatsApp, email o formulario. Eventos privados, catering y consultas sobre Sushi&Cebiches.",
};

export default function ContactoLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
