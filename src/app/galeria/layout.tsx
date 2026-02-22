import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Galería",
    description:
        "Galería de fotos y videos de Sushi&Cebiches. Platos, ambiente y la vibra #BuenRollo en imágenes.",
};

export default function GaleriaLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
