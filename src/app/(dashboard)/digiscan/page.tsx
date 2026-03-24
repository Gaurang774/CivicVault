"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/shared/PageHeader";
import { DropZone } from "@/components/digiscan/DropZone";
import { ScanHistory } from "@/components/digiscan/ScanHistory";
import { PipelineTracker } from "@/components/digiscan/PipelineTracker";
import { ScanLine, Box } from "lucide-react";
import { digiScanApi } from "@/lib/api/digiscan.api";
import { ScanJob, PipelineStep } from "@/types/scan.types";
import { toast } from "sonner";
import { useScanStore } from "@/store/scanStore";

export default function DigiScanPage() {
  const router = useRouter();
  const [activeJob, setActiveJob] = useState<ScanJob | null>(null);
  const addScanJob = useScanStore(state => state.addScanJob);
  const updateStepStatus = useScanStore(state => state.updateStepStatus);

  const handleUpload = async (file: File) => {
    try {
      toast.info("Uploading scan to pipeline...");
      const job = await digiScanApi.uploadScan(file);
      setActiveJob(job);
      addScanJob(job);

      // Start simulation
      digiScanApi.simulatePipelineProgress(job.id, (step: PipelineStep, status: "waiting" | "active" | "done" | "error") => {
        // Update local state for immediate feedback
        setActiveJob(prev => {
          if (!prev) return prev;
          return {
            ...prev,
            currentStep: step,
            stepStatuses: {
              ...prev.stepStatuses,
              [step]: status
            }
          };
        });
        
        // Update Zustand store
        updateStepStatus(job.id, step, status);

        if (step === "Classify" && status === "done") {
             toast.success("Classification Complete", {
               description: "Review required to finalize document.",
               action: {
                 label: "Review Now",
                 onClick: () => router.push(`/digiscan/review/${job.id}`)
               }
             });
        }
      });
      
    } catch (e) {
      toast.error("Failed to upload scan");
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-[1200px] mx-auto w-full">
      <PageHeader 
        title="DigiScan Intelligence"
        description="AI-powered OCR and classification pipeline for physical documents."
        icon={<ScanLine className="w-6 h-6" />}
      />

      {activeJob ? (
        <div className="mb-10 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="bg-card border rounded-2xl shadow-sm overflow-hidden">
             <div className="bg-secondary/10 px-6 py-4 border-b flex items-center justify-between">
                <div>
                   <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                     <Box className="w-5 h-5 text-secondary" />
                     Active Pipeline: {activeJob.fileName}
                   </h3>
                   <p className="text-sm text-secondary font-mono mt-1 opacity-80">ID: {activeJob.id}</p>
                </div>
                {activeJob.currentStep === "Classify" && activeJob.stepStatuses.Classify === "done" && (
                   <button 
                     onClick={() => router.push(`/digiscan/review/${activeJob.id}`)}
                     className="px-4 py-2 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary/90 transition shadow-sm"
                   >
                     Review Classification
                   </button>
                )}
             </div>
             
             <div className="py-8 bg-gradient-to-b from-card to-muted/20">
               <PipelineTracker job={activeJob} />
             </div>
           </div>
        </div>
      ) : (
        <div className="mb-10">
          <DropZone onUpload={handleUpload} />
        </div>
      )}

      <div className="space-y-4">
        <h3 className="text-xl font-bold tracking-tight">Recent Scans</h3>
        <ScanHistory />
      </div>
    </div>
  );
}
