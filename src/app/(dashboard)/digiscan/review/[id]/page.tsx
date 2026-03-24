"use client";

import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useScanJob } from "@/hooks/useScan";
import { PageHeader } from "@/components/shared/PageHeader";
import { OCRPreview } from "@/components/digiscan/OCRPreview";
import { ClassifyResult } from "@/components/digiscan/ClassifyResult";
import { ConfirmSend } from "@/components/digiscan/ConfirmSend";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { SearchCheck, HardDrive, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function OCRReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: job, isLoading, isError } = useScanJob(id);
  
  const [editedText, setEditedText] = useState("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [showConfirm, setShowConfirm] = useState(false);

  // Initialize state when job data loads
  useEffect(() => {
    if (job?.ocrResult) {
      setEditedText(job.ocrResult.text);
    }
    if (job?.classifyResult) {
      setSelectedType(job.classifyResult.primaryType);
    }
  }, [job]);

  if (isLoading) {
    return (
      <div className="p-8 animate-pulse flex flex-col gap-6 w-full max-w-7xl mx-auto">
        <div className="h-16 bg-muted rounded-xl w-1/3"></div>
        <div className="h-[600px] bg-muted rounded-xl"></div>
      </div>
    );
  }

  if (isError || !job || !job.ocrResult || !job.classifyResult) {
    return (
      <div className="p-8">
        <EmptyState 
          title="Review Not Ready or Found" 
          description="Either the scan ID is invalid or the pipeline hasn't generated OCR/Classification data yet."
          action={<Link href="/digiscan"><Button type="button">Return to DigiScan</Button></Link>}
        />
      </div>
    );
  }

  const handleSaveText = (newText: string) => {
    setEditedText(newText);
    toast.success("OCR Text edits saved locally.");
    // In real app, make an API patch call to update job
  };

  return (
    <div className="p-6 md:p-8 max-w-[1600px] mx-auto flex flex-col h-full gap-6">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
         <PageHeader 
            title="Scan Review Pipeline"
            description={`Reviewing: ${job.fileName}`}
            icon={<SearchCheck className="w-6 h-6" />}
            breadcrumbs={[
              { label: "DigiScan", href: "/digiscan" },
              { label: "Review" },
            ]}
         />
         <div className="flex gap-3 mb-8 shrink-0">
            <Link href="/digiscan"><Button variant="outline" className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Back</Button></Link>
            <Button onClick={() => setShowConfirm(true)} className="bg-secondary hover:bg-secondary/90 text-white shadow-md">
              <HardDrive className="w-4 h-4 mr-2" /> Confirm & Send to DocVault
            </Button>
         </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 flex-1 min-h-0">
         <div className="flex flex-col h-full min-h-[500px]">
            <OCRPreview 
               imageUrl={job.fileUrl} 
               initialText={job.ocrResult.text}
               onTextChange={handleSaveText}
               confidence={job.ocrResult.confidence}
            />
         </div>
         <div className="flex flex-col gap-6">
            <ClassifyResult 
               result={job.classifyResult}
               selectedType={selectedType}
               onTypeChange={setSelectedType}
            />
            
            <div className="bg-muted/30 p-6 rounded-xl border border-dashed flex flex-col items-center justify-center text-center text-muted-foreground flex-1 min-h-[150px]">
               <h4 className="font-semibold text-foreground mb-1">Pipeline Validation Check</h4>
               <p className="text-sm max-w-sm">
                 Please ensure the document text is legible and the classification aligns with the content before sending it to permanent storage.
               </p>
            </div>
         </div>
      </div>

      <ConfirmSend 
        open={showConfirm} 
        onOpenChange={setShowConfirm} 
        job={job}
        classifiedType={selectedType}
      />
    </div>
  );
}
