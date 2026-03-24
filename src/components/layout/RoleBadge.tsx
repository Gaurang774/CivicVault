import { Role } from "@/types/auth.types";
import { Badge } from "@/components/ui/badge";

interface RoleBadgeProps {
  role: Role;
  className?: string;
}

export function RoleBadge({ role, className }: RoleBadgeProps) {
  const variants: Record<Role, { variant: "default" | "secondary" | "destructive" | "outline", label: string, colorClass: string }> = {
    [Role.ADMIN]: { variant: "default", label: "Admin", colorClass: "bg-danger hover:bg-danger/90 text-white border-transparent" },
    [Role.OPERATOR]: { variant: "secondary", label: "Operator", colorClass: "bg-secondary hover:bg-secondary/90 text-white border-transparent" },
    [Role.VIEWER]: { variant: "outline", label: "Viewer", colorClass: "border-primary/20 text-primary" },
  };

  const config = variants[role];

  return (
    <Badge variant={config.variant} className={`${config.colorClass} ${className || ''}`}>
      {config.label}
    </Badge>
  );
}
