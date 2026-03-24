import { ReactNode } from "react";
import { FolderSearch } from "lucide-react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ 
  icon = <FolderSearch className="w-12 h-12 text-muted-foreground/50" />, 
  title, 
  description, 
  action 
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center rounded-xl border border-dashed border-border/60 bg-muted/10 min-h-[400px]">
      <div className="p-4 bg-muted/30 rounded-full mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold tracking-tight mb-2 text-foreground">
        {title}
      </h3>
      <p className="text-muted-foreground max-w-sm mb-6">
        {description}
      </p>
      {action && (
        <div className="mt-2">
          {action}
        </div>
      )}
    </div>
  );
}
