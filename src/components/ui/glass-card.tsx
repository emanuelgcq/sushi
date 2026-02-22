"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Blur intensity */
    intensity?: "subtle" | "medium" | "strong";
    /** Glow color */
    glow?: "citrus" | "mint" | "aji" | "none";
    /** Interactive hover effects */
    interactive?: boolean;
}

const intensityStyles = {
    subtle: "glass",
    medium: "glass-strong",
    strong:
        "bg-white/[0.08] backdrop-blur-[32px] backdrop-saturate-[220%] border border-white/[0.15]",
} as const;

const glowHoverStyles = {
    citrus: "hover:glow-citrus",
    mint: "hover:glow-mint",
    aji: "hover:glow-aji",
    none: "",
} as const;

export function GlassCard({
    intensity = "subtle",
    glow = "none",
    interactive = false,
    className,
    children,
    ...props
}: GlassCardProps) {
    const classes = cn(
        "rounded-2xl p-6",
        intensityStyles[intensity],
        glowHoverStyles[glow],
        interactive && "transition-all duration-300 cursor-pointer",
        className
    );

    if (interactive) {
        return (
            <motion.div
                className={classes}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                {...(props as React.ComponentPropsWithoutRef<typeof motion.div>)}
            >
                {children}
            </motion.div>
        );
    }

    return (
        <div className={classes} {...props}>
            {children}
        </div>
    );
}
