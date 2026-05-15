import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export function Logo({ className, iconOnly = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {!iconOnly && (
        <span className="text-2xl font-bold tracking-tight text-foreground">
          Trip<span className="text-primary">Genius</span>AI
        </span>
      )}
    </div>
  )
}
