import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Max-width variant */
    size?: "sm" | "md" | "lg" | "xl" | "full";
    /** Add horizontal padding */
    padded?: boolean;
    /** Render as a different element */
    as?: React.ElementType;
}

const sizeMap = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-6xl",
    xl: "max-w-7xl",
    full: "max-w-full",
} as const;

export function Container({
    size = "xl",
    padded = true,
    as: Component = "div",
    className,
    children,
    ...props
}: ContainerProps) {
    return (
        <Component
            className={cn(
                "mx-auto w-full",
                sizeMap[size],
                padded && "px-5 sm:px-8 lg:px-12",
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
}
