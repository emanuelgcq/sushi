"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionTitleProps {
    /** Small label above the heading */
    label?: string;
    /** The main heading text */
    title: string;
    /** Optional description paragraph */
    description?: string;
    /** Text alignment */
    align?: "left" | "center" | "right";
    /** Gradient style for the title */
    gradient?: "citrus" | "brand" | "fire" | "none";
    /** HTML heading level */
    as?: "h1" | "h2" | "h3";
    className?: string;
}

const gradientMap = {
    citrus: "text-gradient-citrus",
    brand: "text-gradient-brand",
    fire: "text-gradient-fire",
    none: "text-foreground",
} as const;

const alignMap = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
} as const;

export function SectionTitle({
    label,
    title,
    description,
    align = "center",
    gradient = "none",
    as: Heading = "h2",
    className,
}: SectionTitleProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className={cn("max-w-3xl mb-12 md:mb-16", alignMap[align], className)}
        >
            {label && (
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-citrus mb-4">
                    {label}
                </span>
            )}

            <Heading
                className={cn(
                    "font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight",
                    gradientMap[gradient]
                )}
            >
                {title}
            </Heading>

            {description && (
                <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    {description}
                </p>
            )}
        </motion.div>
    );
}
