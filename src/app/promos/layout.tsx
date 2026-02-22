import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Promos",
    description:
        "Promos y ofertas en Sushi&Cebiches. Almuerzo desde $9.99, happy hour, combos y más descuentos.",
};

export default function PromosLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
