import { cn } from "@/lib/utils"

interface SectionHeaderProps extends Omit<
  React.ComponentProps<"div">,
  "title"
> {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: "left" | "center"
  action?: React.ReactNode
}

export function SectionHeader({
  className,
  eyebrow,
  title,
  description,
  align = "left",
  action,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-6 sm:mb-8",
        align === "center" && "text-center",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "flex flex-wrap items-end justify-between gap-2",
          align === "center" && "justify-center",
        )}
      >
        <div>
          {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
          <h2 className="text-xl min-[360px]:text-2xl font-bold tracking-tight sm:text-4xl text-balance">
            {title}
          </h2>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {description && (
        <p
          className={cn(
            "mt-3 text-muted-foreground max-w-2xl text-pretty",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
