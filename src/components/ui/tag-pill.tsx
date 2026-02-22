"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface TagPillProps {
    children: React.ReactNode;
    /** Color variant */
    variant?: "citrus" | "mint" | "aji" | "ocean" | "muted";
    /** Size */
    size?: "sm" | "md";
    /** Optional icon before text */
    icon?: React.ReactNode;
    className?: string;
}

const variantStyles = {
    citrus:
        "bg-citrus/10 text-citrus border-citrus/20 hover:bg-citrus/15 hover:border-citrus/30",
    mint:
        "bg-mint/10 text-mint border-mint/20 hover:bg-mint/15 hover:border-mint/30",
    aji:
        "bg-aji/10 text-aji border-aji/20 hover:bg-aji/15 hover:border-aji/30",
    ocean:
        "bg-ocean/10 text-ocean-light border-ocean/20 hover:bg-ocean/15 hover:border-ocean/30",
    muted:
        "bg-muted text-muted-foreground border-border hover:bg-muted/80",
} as const;

const sizeStyles = {
    sm: "px-3 py-1 text-xs gap-1.5",
    md: "px-4 py-1.5 text-sm gap-2",
} as const;

export function TagPill({
    children,
    variant = "citrus",
    size = "sm",
    icon,
    className,
}: TagPillProps) {
    return (
        <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={cn(
                "inline-flex items-center font-medium rounded-full border",
                "transition-colors duration-200",
                "select-none",
                sizeStyles[size],
                variantStyles[variant],
                className
            )}
        >
            {icon && <span className="flex-shrink-0">{icon}</span>}
            {children}
        </motion.span>
    );
}
