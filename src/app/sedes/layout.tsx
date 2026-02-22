import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sedes",
    description:
        "Encuéntranos en Barquisimeto, San Cristóbal, Caracas, Lechería y Valencia. Horarios, mapas y contacto de cada sede.",
};

export default function SedesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
