import Link from "next/link";
import { Document } from "@/types/document.types";
import { formatFileSize, formatDate } from "@/lib/utils/formatters";
import { StatusPill } from "./StatusPill";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { FileText, Building2, Calendar, HardDrive, Cpu } from "lucide-react";

interface DocumentCardProps {
  document: Document;
}

export function DocumentCard({ document }: DocumentCardProps) {
  return (
    <Link href={`/docvault/${document.id}`} className="block group">
      <Card className="h-full transition-all duration-200 hover:shadow-md hover:border-primary/40 flex flex-col cursor-pointer bg-card">
        <CardHeader className="p-4 pb-0 space-y-0">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2.5 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <FileText className="w-5 h-5" />
            </div>
            <StatusPill status={document.verificationStatus} />
          </div>
          <h3 className="font-semibold text-base leading-tight line-clamp-2 mt-2 group-hover:text-primary transition-colors">
            {document.title}
          </h3>
        </CardHeader>
        
        <CardContent className="p-4 pt-3 flex-1">
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="inline-flex items-center rounded-md bg-secondary/15 px-2 py-0.5 text-xs font-semibold text-secondary transition-colors group-hover:bg-secondary/25">
              {document.metadata.type}
            </span>
            {document.metadata.accessLevel === "Confidential" && (
              <span className="inline-flex items-center rounded-md bg-warning/15 px-2 py-0.5 text-xs font-semibold text-warning">
                Confidential
              </span>
            )}
            {document.source === "digiscan" && (
              <span className="inline-flex items-center gap-1 rounded-md bg-violet-500/15 px-2 py-0.5 text-xs font-semibold text-violet-600 dark:text-violet-400">
                <Cpu className="w-3 h-3" />
                Via DigiScan
              </span>
            )}
          </div>
          
          <div className="space-y-2 text-sm text-muted-foreground mt-auto">
            <div className="flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{document.metadata.department}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>{formatDate(document.uploadDate)}</span>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="p-4 pt-0 text-xs text-muted-foreground/70 border-t border-border/50 bg-muted/20 flex justify-between items-center rounded-b-xl mt-auto h-11">
          <div className="flex items-center gap-1.5">
            <HardDrive className="w-3.5 h-3.5" />
            {formatFileSize(document.fileSize)}
          </div>
          <div className="truncate max-w-[120px]">
            By {document.uploaderName.split(' ')[0]}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
