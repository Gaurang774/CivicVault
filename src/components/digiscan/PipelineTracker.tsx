"use client";

import { ScanJob, PipelineStep } from "@/types/scan.types";
import { Check, Loader2, AlertCircle, FileUp, ScanText, BrainCircuit, HardDrive } from "lucide-react";
import { cn } from "@/lib/utils";

interface PipelineTrackerProps {
  job: ScanJob;
}

const STEPS: { id: PipelineStep; label: string; icon: React.ElementType }[] = [
  { id: "Upload", label: "Upload & Verify", icon: FileUp },
  { id: "OCR", label: "Extract Text", icon: ScanText },
  { id: "Classify", label: "Auto-Classify", icon: BrainCircuit },
  { id: "Store", label: "DocVault Sync", icon: HardDrive }
];

export function PipelineTracker({ job }: PipelineTrackerProps) {
  return (
    <div className="w-full py-6 px-4">
      <div className="flex items-center justify-between relative max-w-3xl mx-auto">
        
        {/* Connecting Lines */}
        <div className="absolute top-5 left-8 right-8 h-1 flex bg-muted rounded-full">
           {STEPS.map((step, idx) => {
             if (idx === STEPS.length - 1) return null;
             const status = job.stepStatuses[step.id];
             const nextStatus = job.stepStatuses[STEPS[idx+1].id];
             
             let lineClass = "bg-muted";
             if (status === "done" && (nextStatus === "active" || nextStatus === "done")) {
               lineClass = "bg-primary transition-colors duration-500";
             }
             if (status === "done" && nextStatus === "error") {
               lineClass = "bg-danger transition-colors duration-500";
             }
             
             return (
               <div key={`line-${idx}`} className={cn("h-full flex-1", lineClass)} />
             )
           })}
        </div>

        {/* Steps */}
        {STEPS.map((step, idx) => {
          const status = job.stepStatuses[step.id];
          const isActive = status === "active" || (status === "waiting" && job.currentStep === step.id);
          const isDone = status === "done";
          const isError = status === "error";
          const Icon = step.icon;

          return (
            <div key={step.id} className="relative flex flex-col items-center gap-3 z-10 bg-card px-2">
              <div 
                className={cn(
                  "w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                  isDone ? "bg-primary border-primary text-primary-foreground" :
                  isError ? "bg-danger border-danger text-destructive-foreground" :
                  isActive ? "bg-primary/10 border-primary text-primary ring-4 ring-primary/20" :
                  "bg-muted border-muted-foreground/30 text-muted-foreground"
                )}
              >
                {isError ? (
                  <AlertCircle className="w-5 h-5" />
                ) : isDone ? (
                  <Check className="w-5 h-5" />
                ) : isActive && status === "active" ? (
                  <Icon className="w-5 h-5 animate-pulse" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </div>
              <div className="flex flex-col items-center text-center">
                <span className={cn(
                  "text-sm font-semibold",
                  isActive || isDone ? "text-foreground" : 
                  isError ? "text-danger" : "text-muted-foreground"
                )}>
                  {step.label}
                </span>
                
                {/* Status indicator text */}
                <span className={cn(
                  "text-xs mt-1 lowercase font-medium px-2 py-0.5 rounded-full inline-flex items-center gap-1.5",
                  isActive && status === "active" ? "bg-primary/10 text-primary" : "hidden"
                )}>
                   <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Processing
                </span>
                
                {isActive && status === "waiting" && step.id === "Classify" && (
                   <span className="text-[10px] text-warning font-semibold mt-1 uppercase tracking-wider bg-warning/10 px-1.5 py-0.5 rounded">Action Req</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
