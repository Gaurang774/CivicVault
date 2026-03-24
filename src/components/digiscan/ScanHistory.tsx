"use client";

import { useScanHistory } from "@/hooks/useScan";
import { formatFileSize, formatDate } from "@/lib/utils/formatters";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileImage, FileText, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";
import { ScanJob } from "@/types/scan.types";

export function ScanHistory() {
  const { data: scans, isLoading } = useScanHistory();
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="w-full h-48 border rounded-lg flex items-center justify-center bg-muted/20">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm">Loading scan history...</p>
        </div>
      </div>
    );
  }

  if (!scans || scans.length === 0) {
    return (
      <div className="w-full py-12 border rounded-lg flex flex-col items-center justify-center bg-muted/10 text-center">
        <FileImage className="w-10 h-10 text-muted-foreground/40 mb-3" />
        <h4 className="font-medium text-foreground">No recent scans</h4>
        <p className="text-sm text-muted-foreground mt-1 max-w-sm">Scan history will appear here once you upload documents for digitization.</p>
      </div>
    );
  }

  const getStatusDisplay = (job: ScanJob) => {
    if (job.currentStep === "Store" && job.stepStatuses.Store === "done") {
      return { 
        label: "Completed", 
        color: "text-success bg-success/10 border-success/20", 
        icon: CheckCircle2,
        action: null
      };
    }
    
    if (job.stepStatuses.OCR === "error" || job.stepStatuses.Upload === "error") {
      return { 
        label: "Failed", 
        color: "text-danger bg-danger/10 border-danger/20", 
        icon: AlertTriangle,
        action: "Retry"
      };
    }

    if (job.currentStep === "Classify" && job.stepStatuses.Classify === "waiting") {
      return { 
        label: "Review Required", 
        color: "text-warning bg-warning/10 border-warning/20", 
        icon: AlertTriangle,
        action: "Review"
      };
    }

    return { 
      label: "Processing", 
      color: "text-primary bg-primary/10 border-primary/20", 
      icon: Clock,
      action: "View"
    };
  };

  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead>File</TableHead>
            <TableHead>Date Uploaded</TableHead>
            <TableHead>Pipeline Status</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {scans.map((job) => {
            const status = getStatusDisplay(job);
            const Icon = status.icon;
            
            return (
              <TableRow key={job.id} className="hover:bg-muted/30 transition-colors">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-secondary/10 text-secondary rounded">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-medium text-sm line-clamp-1" title={job.fileName}>{job.fileName}</p>
                      <p className="text-xs text-muted-foreground font-mono">{job.id.split('_')[1]}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {formatDate(job.uploadDate)}
                </TableCell>
                <TableCell>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${status.color}`}>
                    <Icon className="w-3.5 h-3.5" />
                    {status.label}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  {status.action && (
                    <Button 
                      variant="ghost" 
                      onClick={() => router.push(`/digiscan/review/${job.id}`)}
                      className={status.action === "Review" ? "text-primary hover:text-primary hover:bg-primary/10" : ""}
                    >
                      {status.action} <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
