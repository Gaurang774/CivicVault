"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";
import { ScanLine, UploadCloud } from "lucide-react";

interface DropZoneProps {
  onUpload: (file: File) => void;
  isUploading?: boolean;
}

export function DropZone({ onUpload, isUploading }: DropZoneProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    
    // Validate file type
    const file = acceptedFiles[0];
    const validTypes = ['image/jpeg', 'image/png', 'image/tiff', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
      toast.error("Invalid file format. Please upload JPG, PNG, TIFF, or PDF.");
      return;
    }
    
    onUpload(file);
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/tiff': ['.tiff', '.tif'],
      'application/pdf': ['.pdf']
    },
    maxFiles: 1,
    disabled: isUploading
  });

  return (
    <div 
      {...getRootProps()} 
      className={`border-3 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all duration-300 relative overflow-hidden group
        ${isDragActive ? "border-primary bg-primary/5 scale-[1.02]" : "border-border hover:border-secondary/50 hover:bg-secondary/5"}
        ${isUploading ? "opacity-50 pointer-events-none" : ""}`}
    >
      <input {...getInputProps()} />
      
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02] -z-10" />
      
      <div className="flex flex-col items-center gap-6 relative z-10">
        <div className={`p-6 rounded-full transition-colors duration-300 
          ${isDragActive ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 animate-bounce" : "bg-muted text-muted-foreground group-hover:bg-secondary group-hover:text-secondary-foreground"}`}>
           {isDragActive ? <UploadCloud className="w-12 h-12" /> : <ScanLine className="w-12 h-12" />}
        </div>
        
        <div className="space-y-2">
          <h3 className="text-2xl font-bold tracking-tight text-foreground">
            {isDragActive ? "Initating Scan Capture..." : "Feed Document to DigiScan"}
          </h3>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Drag & drop a physical scan or document photo to extract text and auto-classify.
          </p>
        </div>
        
        <div className="flex items-center gap-4 mt-2">
           <span className="px-3 py-1 rounded-full bg-muted border text-xs font-semibold text-muted-foreground">PNG</span>
           <span className="px-3 py-1 rounded-full bg-muted border text-xs font-semibold text-muted-foreground">JPG</span>
           <span className="px-3 py-1 rounded-full bg-muted border text-xs font-semibold text-muted-foreground">TIFF</span>
           <span className="px-3 py-1 rounded-full bg-muted border text-xs font-semibold text-muted-foreground">PDF</span>
        </div>
      </div>
    </div>
  );
}
