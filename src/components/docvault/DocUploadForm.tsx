"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { computeFileHash } from "@/lib/utils/hash";
import { docVaultApi } from "@/lib/api/docvault.api";
import { formatFileSize } from "@/lib/utils/formatters";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UploadCloud, File as FileIcon, X, CheckCircle2, Loader2, KeySquare } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useDocStore } from "@/store/docStore";

const uploadSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  department: z.string().min(1, "Please select a department"),
  type: z.string().min(1, "Please select a document type"),
  tags: z.string().optional(),
  accessLevel: z.enum(["Public", "Restricted", "Confidential"])
});

type UploadFormValues = z.infer<typeof uploadSchema>;

export function DocUploadForm() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [hash, setHash] = useState<string | null>(null);
  const [isHashing, setIsHashing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      tags: "",
      accessLevel: "Restricted"
    }
  });

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    const selectedFile = acceptedFiles[0];
    setFile(selectedFile);
    
    // Auto populate title 
    setValue("title", selectedFile.name.replace(/\.[^/.]+$/, ""));
    
    // Compute Hash immediately
    setIsHashing(true);
    try {
      const computedHash = await computeFileHash(selectedFile);
      setHash(computedHash);
    } catch {
      toast.error("Failed to generate file hash");
    } finally {
      setIsHashing(false);
    }
  }, [setValue]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
    maxSize: 50 * 1024 * 1024 // 50MB
  });

  const onSubmit = async (data: UploadFormValues) => {
    if (!file || !hash) {
      toast.error("Please provide a valid file to upload");
      return;
    }

    setIsUploading(true);
    setProgress(10);
    
    try {
      // Build FormData
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", data.title);
      formData.append("department", data.department);
      formData.append("type", data.type);
      formData.append("tags", data.tags || "");
      formData.append("accessLevel", data.accessLevel);
      formData.append("hash", hash);

      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(p => (p >= 90 ? 90 : p + 10));
      }, 150);

      const d = await docVaultApi.uploadDocument(formData);
      
      clearInterval(progressInterval);
      setProgress(100);
      
      toast.success("Document uploaded successfully", {
        description: "It has been sent to the verification queue.",
        icon: <CheckCircle2 className="text-success" />
      });
      
      setTimeout(() => {
        router.push(`/docvault/${d.id}`);
      }, 800);
    } catch (e) {
      toast.error("Upload failed");
      setIsUploading(false);
      setProgress(0);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Target Zone */}
      <div className="flex flex-col gap-6">
        <div>
           <Label className="text-lg font-semibold">1. Select Document</Label>
           <p className="text-sm text-muted-foreground mb-3">Upload PDF documents for secure governance storage.</p>
        </div>

        {!file ? (
          <div 
            {...getRootProps()} 
            className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors
              ${isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/50"}`}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center gap-3">
              <div className="p-4 bg-muted rounded-full">
                 <UploadCloud className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="space-y-1">
                <p className="font-medium text-foreground">
                  {isDragActive ? "Drop file here" : "Drag & drop file here, or click to select"}
                </p>
                <p className="text-sm text-muted-foreground">
                  PDF up to 50MB
                </p>
              </div>
            </div>
          </div>
        ) : (
          <Card className="border-primary/20 bg-primary/5">
             <CardContent className="p-4 flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg text-primary shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground truncate" title={file.name}>{file.name}</p>
                  <p className="text-sm text-muted-foreground">{formatFileSize(file.size)} &middot; PDF</p>
                  
                  <div className="mt-4 p-3 bg-white dark:bg-black/20 rounded-lg border border-border shadow-sm">
                    <div className="flex items-center gap-2 mb-1.5">
                      <KeySquare className="w-4 h-4 text-primary" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">SHA-256 Hash</span>
                      {isHashing && <Loader2 className="w-3 h-3 animate-spin ml-auto" />}
                      {!isHashing && hash && <CheckCircle2 className="w-3.5 h-3.5 text-success ml-auto" />}
                    </div>
                    {isHashing ? (
                      <div className="h-5 bg-muted rounded animate-pulse w-full max-w-[200px]" />
                    ) : (
                      <p className="text-[11px] md:text-xs font-mono break-all text-primary/80">
                        {hash || "Failed to generate"}
                      </p>
                    )}
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="shrink-0 rounded-full hover:bg-destructive/10 hover:text-destructive" onClick={() => { setFile(null); setHash(null); }}>
                   <X className="w-4 h-4" />
                </Button>
             </CardContent>
          </Card>
        )}
      </div>

      {/* Metadata Form */}
      <div>
        <div className="mb-6">
           <Label className="text-lg font-semibold">2. Document Metadata</Label>
           <p className="text-sm text-muted-foreground">Classify the document to complete the upload.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 bg-card border rounded-xl p-6 shadow-sm">
          <div className="space-y-2">
            <Label htmlFor="title">Document Title <span className="text-destructive">*</span></Label>
            <Input id="title" placeholder="e.g. City Council Minutes - March 2026" {...register("title")} disabled={isUploading} className={errors.title ? "border-destructive" : ""} />
            {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="department">Department <span className="text-destructive">*</span></Label>
              <Select disabled={isUploading} onValueChange={(v) => setValue("department", v as string)}>
                <SelectTrigger id="department" className={errors.department ? "border-destructive" : ""}>
                  <SelectValue placeholder="Select dept..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="City Council">City Council</SelectItem>
                  <SelectItem value="Urban Planning">Urban Planning</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="Procurement">Procurement</SelectItem>
                </SelectContent>
              </Select>
              {errors.department && <p className="text-xs text-destructive">{errors.department.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Document Type <span className="text-destructive">*</span></Label>
              <Select disabled={isUploading} onValueChange={(v) => setValue("type", v as string)}>
                <SelectTrigger id="type" className={errors.type ? "border-destructive" : ""}>
                  <SelectValue placeholder="Select type..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Meeting Minutes">Meeting Minutes</SelectItem>
                  <SelectItem value="Resolution">Resolution</SelectItem>
                  <SelectItem value="Contract">Contract</SelectItem>
                  <SelectItem value="Financial Report">Financial Report</SelectItem>
                  <SelectItem value="Permit">Permit</SelectItem>
                </SelectContent>
              </Select>
              {errors.type && <p className="text-xs text-destructive">{errors.type.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags">Tags (comma separated)</Label>
            <Input id="tags" placeholder="e.g. budgeting, Q1, approved" {...register("tags")} disabled={isUploading} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="accessLevel">Access Level <span className="text-destructive">*</span></Label>
            <Select disabled={isUploading} defaultValue="Restricted" onValueChange={(v) => setValue("accessLevel", v as "Public" | "Restricted" | "Confidential")}>
              <SelectTrigger id="accessLevel">
                <SelectValue placeholder="Select access level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Public">Public</SelectItem>
                <SelectItem value="Restricted">Restricted</SelectItem>
                <SelectItem value="Confidential">Confidential</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {isUploading && (
             <div className="w-full h-2 bg-muted rounded-full overflow-hidden mt-4">
                <div 
                  className="h-full bg-primary transition-all duration-300" 
                  style={{ width: `${progress}%` }} 
                />
             </div>
          )}

          <Button type="submit" className="w-full mt-2" disabled={!file || !hash || isUploading}>
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Uploading & Registering...
              </>
            ) : (
              "Upload to DocVault"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
// Fix duplicate FileText import
const FileText = ({ className }: {className?: string}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>;
