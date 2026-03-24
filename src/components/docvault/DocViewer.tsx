"use client";

import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { Loader2, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VerificationStatus } from "@/types/document.types";

// Setup worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface DocViewerProps {
  url: string;
  verificationStatus: VerificationStatus;
}

export function DocViewer({ url, verificationStatus }: DocViewerProps) {
  const [numPages, setNumPages] = useState<number>();
  const [scale, setScale] = useState(1.0);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  return (
    <div className="flex flex-col h-full bg-muted/20 border rounded-xl overflow-hidden relative">
      {/* Viewer Toolbar */}
      <div className="bg-card border-b p-2 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={() => setScale(s => Math.max(0.5, s - 0.1))} className="h-8 w-8">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-xs font-medium w-12 text-center">{Math.round(scale * 100)}%</span>
          <Button variant="ghost" size="icon" onClick={() => setScale(s => Math.min(2.5, s + 0.1))} className="h-8 w-8">
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="text-xs text-muted-foreground mr-4">
          {numPages ? `Pages: ${numPages}` : "Loading..."}
        </div>
      </div>

      {/* Verification Overlay Indicator */}
      {verificationStatus === "Tampered" && (
        <div className="absolute top-14 inset-x-0 bg-danger/90 text-white pointer-events-none p-2 text-center text-sm font-semibold shadow-md z-20 backdrop-blur-sm">
          WARNING: Document failed hash verification. Content may be altered.
        </div>
      )}

      {/* Document Area */}
      <div className="flex-1 overflow-auto custom-scrollbar p-4 flex justify-center bg-gray-100/50 dark:bg-black/20">
        <Document
          file={url}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={
            <div className="flex flex-col items-center justify-center p-12 text-muted-foreground h-full gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm font-medium">Loading PDF viewer...</p>
            </div>
          }
          error={
             <div className="flex flex-col items-center justify-center p-12 text-muted-foreground bg-white dark:bg-card border rounded-lg shadow-sm w-full max-w-lg mt-10">
                <p className="text-sm font-medium mb-4">Error loading PDF</p>
                <div className="w-full h-80 bg-muted/30 rounded flex items-center justify-center text-xs opacity-60">
                  (Mock PDF Preview Placeholder)
                </div>
             </div>
          }
        >
          {Array.from(new Array(numPages || 0), (el, index) => (
            <div key={`page_${index + 1}`} className="mb-6 shadow-lg border rounded flex justify-center bg-white overflow-hidden">
               <Page 
                 pageNumber={index + 1} 
                 scale={scale} 
                 renderTextLayer={true}
                 renderAnnotationLayer={false}
               />
            </div>
          ))}
        </Document>
      </div>
    </div>
  );
}
