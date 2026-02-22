import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Menú",
    description:
        "Descubre nuestra carta de sushi, cebiches, bowls, combos y coctelería. Fusión nikkei premium con ingredientes frescos.",
};

export default function MenuLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
