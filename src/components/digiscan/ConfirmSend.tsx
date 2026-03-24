"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { HardDrive, Loader2, Send } from "lucide-react";
import { useDocStore } from "@/store/docStore";
import { useScanStore } from "@/store/scanStore";
import { ScanJob } from "@/types/scan.types";
import { useAuth } from "@/lib/auth/useAuth";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { computeFileHash } from "@/lib/utils/hash";

const metadataSchema = z.object({
  title: z.string().min(3),
  department: z.string().min(1),
  accessLevel: z.enum(["Public", "Restricted", "Confidential"])
});

type MetadataForm = z.infer<typeof metadataSchema>;

interface ConfirmSendProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  job: ScanJob;
  classifiedType: string;
}

export function ConfirmSend({ open, onOpenChange, job, classifiedType }: ConfirmSendProps) {
  const [isSending, setIsSending] = useState(false);
  const router = useRouter();
  const addDocument = useDocStore(state => state.addDocument);
  const updateStepStatus = useScanStore(state => state.updateStepStatus);
  const { user } = useAuth();
  
  // Try to determine department based on type
  const guessDepartment = (type: string) => {
    const defaultMap: Record<string, string> = {
      "Meeting Minutes": "City Council",
      "Property Deed": "Urban Planning",
      "Resolution": "City Council",
      "Financial Report": "Finance",
      "Contract": "Procurement",
      "Permit": "Urban Planning"
    };
    return defaultMap[type] || "City Council";
  };

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<MetadataForm>({
    resolver: zodResolver(metadataSchema),
    defaultValues: {
      title: job.fileName.replace(/\.[^/.]+$/, ""),
      department: guessDepartment(classifiedType),
      accessLevel: "Restricted" // Default safe
    }
  });

  const onSubmit = async (data: MetadataForm) => {
    setIsSending(true);
    
    try {
      // Simulate Final API Store logic
      updateStepStatus(job.id, "Store", "active");
      await new Promise(r => setTimeout(r, 1500));
      
      // We generate a quick dummy hash logic since we don't have the real File object from step 1
      const fakeHash = "digiscan_hash_" + Date.now().toString(16) + "e1f2a3";

      // Register into DocVault directly
      // eslint-disable-next-line react-hooks/purity
      addDocument({
        id: `doc_${Date.now()}`,
        title: data.title,
        uploadDate: new Date().toISOString(),
        uploaderId: user?.id || "unknown",
        uploaderName: user?.name || "DigiScan Operator",
        fileSize: 1048576 * 1.5, // fake 1.5mb
        fileUrl: job.fileUrl,
        hash: fakeHash,
        verificationStatus: "Pending", // Usually sent to pending verification queue
        metadata: {
          department: data.department,
          type: classifiedType,
          tags: ["digiscan", "auto-classified"],
          accessLevel: data.accessLevel
        },
        source: "digiscan"
      });

      updateStepStatus(job.id, "Store", "done");

      toast.success("Document Sent to DocVault", {
        description: "It has been queued for cryptographic verification.",
      });

      onOpenChange(false);
      router.push("/docvault");
      
    } catch(e) {
      updateStepStatus(job.id, "Store", "error");
      toast.error("Failed to store document in DocVault");
      setIsSending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={isSending ? () => {} : onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3">
             <div className="p-2.5 bg-secondary/10 text-secondary rounded-full">
               <HardDrive className="w-5 h-5" />
             </div>
             <div>
               <DialogTitle className="text-xl">Confirm & Send Metadata</DialogTitle>
               <DialogDescription className="mt-1">
                 Finalize metadata to push this document into DocVault.
               </DialogDescription>
             </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
          
          <div className="p-3 bg-muted/50 rounded-lg border text-sm flex justify-between items-center mb-2">
            <span className="text-muted-foreground font-medium">Classified Type:</span>
            <span className="font-bold text-secondary">{classifiedType}</span>
          </div>

          <div className="space-y-2">
            <Label>Document Title <span className="text-destructive">*</span></Label>
            <Input {...register("title")} disabled={isSending} className={errors.title ? "border-destructive" : ""} />
            {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>Department <span className="text-destructive">*</span></Label>
            <Select defaultValue={guessDepartment(classifiedType)} disabled={isSending} onValueChange={(v) => setValue("department", v as string)}>
              <SelectTrigger className={errors.department ? "border-destructive" : ""}>
                <SelectValue placeholder="Select dept..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="City Council">City Council</SelectItem>
                <SelectItem value="Urban Planning">Urban Planning</SelectItem>
                <SelectItem value="Finance">Finance</SelectItem>
                <SelectItem value="Procurement">Procurement</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Access Level <span className="text-destructive">*</span></Label>
            <Select defaultValue="Restricted" disabled={isSending} onValueChange={(v) => setValue("accessLevel", v as "Public" | "Restricted" | "Confidential")}>
              <SelectTrigger>
                <SelectValue placeholder="Select access level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Public">Public</SelectItem>
                <SelectItem value="Restricted">Restricted</SelectItem>
                <SelectItem value="Confidential">Confidential</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="pt-4 mt-6">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSending}>
              Cancel
            </Button>
            <Button type="submit" className="bg-secondary hover:bg-secondary/90 text-white" disabled={isSending}>
              {isSending ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Storing in Vault...</>
              ) : (
                <><Send className="w-4 h-4 mr-2" /> Send to DocVault</>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
