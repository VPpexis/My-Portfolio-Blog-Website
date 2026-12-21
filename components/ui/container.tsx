import { cn } from "@/lib/utils"

interface ContainerProps extends React.ComponentProps<"div"> {
  size?: "default" | "small" | "wide"
}

export function Container({
  className,
  size = "default",
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-8",
        size === "small" && "max-w-3xl",
        size === "default" && "max-w-(--container-max)",
        size === "wide" && "max-w-7xl",
        className
      )}
      {...props}
    />
  )
}
