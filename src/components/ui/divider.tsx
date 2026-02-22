import { cn } from "@/lib/utils";

interface DividerProps {
    className?: string;
    /** Spacing above and below */
    spacing?: "sm" | "md" | "lg";
}

const spacingMap = {
    sm: "my-6",
    md: "my-10",
    lg: "my-16",
} as const;

export function Divider({ className, spacing = "md" }: DividerProps) {
    return (
        <div
            className={cn("divider w-full", spacingMap[spacing], className)}
            role="separator"
            aria-hidden="true"
        />
    );
}
