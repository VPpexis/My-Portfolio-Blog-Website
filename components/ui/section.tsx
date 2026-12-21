import { cn } from "@/lib/utils"

interface SectionProps extends React.ComponentProps<"section"> {
  variant?: "default" | "muted" | "border"
}

export function Section({
  className,
  variant = "default",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "py-(--section-py)",
        variant === "muted" && "bg-muted/70",
        variant === "border" && "border-t",
        className
      )}
      {...props}
    />
  )
}
