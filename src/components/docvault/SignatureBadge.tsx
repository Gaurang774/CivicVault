import { Badge } from "@/components/ui/badge";
import { PenTool, XCircle, FileSignature } from "lucide-react";

interface SignatureBadgeProps {
  status: "Digitally Signed" | "Unsigned" | "Signature Expired";
}

export function SignatureBadge({ status }: SignatureBadgeProps) {
  if (status === "Digitally Signed") {
    return (
      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-primary/10 rounded-md border border-primary/20 text-primary">
        <FileSignature className="w-4 h-4" />
        <span className="text-xs font-semibold">{status}</span>
      </div>
    );
  }

  if (status === "Unsigned") {
    return (
      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-muted rounded-md border border-border text-muted-foreground">
        <PenTool className="w-4 h-4" />
        <span className="text-xs font-semibold">{status}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-warning/15 rounded-md border border-warning/30 text-warning">
      <XCircle className="w-4 h-4" />
      <span className="text-xs font-semibold">{status}</span>
    </div>
  );
}
