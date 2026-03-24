import { VerificationStatus } from "@/types/document.types";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertTriangle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusPillProps {
  status: VerificationStatus;
  className?: string;
  showIcon?: boolean;
}

export function StatusPill({ status, className, showIcon = true }: StatusPillProps) {
  const config = {
    Verified: {
      color: "bg-success/15 text-success hover:bg-success/25 border-success/20",
      icon: CheckCircle2
    },
    Tampered: {
      color: "bg-danger/15 text-danger hover:bg-danger/25 border-danger/20",
      icon: AlertTriangle
    },
    Pending: {
      color: "bg-muted text-muted-foreground hover:bg-muted/80 border-border",
      icon: Clock
    }
  };

  const { color, icon: Icon } = config[status];

  return (
    <Badge variant="outline" className={cn("px-2.5 py-0.5 font-medium flex items-center gap-1.5 transition-colors", color, className)}>
      {showIcon && <Icon className="w-3.5 h-3.5" />}
      {status}
    </Badge>
  );
}
