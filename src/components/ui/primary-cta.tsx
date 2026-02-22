"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface PrimaryCTAProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** Button text */
    children: React.ReactNode;
    /** Size variant */
    size?: "sm" | "md" | "lg";
    /** Visual variant */
    variant?: "citrus" | "mint" | "ghost" | "outline";
    /** Show arrow icon */
    withArrow?: boolean;
    /** Render as anchor */
    href?: string;
}

const sizeStyles = {
    sm: "px-5 py-2.5 text-sm gap-2",
    md: "px-7 py-3.5 text-base gap-2.5",
    lg: "px-9 py-4.5 text-lg gap-3",
} as const;

const variantStyles = {
    citrus: [
        "bg-citrus text-primary-foreground",
        "hover:shadow-[0_0_24px_oklch(0.82_0.165_85_/_30%),0_0_60px_oklch(0.82_0.165_85_/_10%)]",
        "hover:bg-citrus-light",
        "active:bg-citrus-dark",
    ].join(" "),
    mint: [
        "bg-mint text-primary-foreground",
        "hover:shadow-[0_0_24px_oklch(0.78_0.14_165_/_30%),0_0_60px_oklch(0.78_0.14_165_/_10%)]",
        "hover:bg-mint-light",
    ].join(" "),
    ghost: [
        "bg-transparent text-foreground",
        "hover:bg-white/5",
    ].join(" "),
    outline: [
        "bg-transparent text-foreground border border-border",
        "hover:border-citrus/50 hover:text-citrus",
        "hover:shadow-[0_0_16px_oklch(0.82_0.165_85_/_10%)]",
    ].join(" "),
} as const;

export function PrimaryCTA({
    children,
    size = "md",
    variant = "citrus",
    withArrow = false,
    href,
    className,
    ...props
}: PrimaryCTAProps) {
    const classes = cn(
        // Base
        "relative inline-flex items-center justify-center font-medium rounded-xl",
        "transition-all duration-300 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "cursor-pointer select-none",
        // Size
        sizeStyles[size],
        // Variant
        variantStyles[variant],
        className
    );

    const content = (
        <>
            {children}
            {withArrow && (
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            )}
        </>
    );

    if (href) {
        return (
            <motion.a
                href={href}
                className={cn(classes, "group")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
                {content}
            </motion.a>
        );
    }

    return (
        <motion.button
            className={cn(classes, "group")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
        >
            {content}
        </motion.button>
    );
}
