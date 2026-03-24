"use client";

import { useState } from "react";
import { ZoomIn, ZoomOut, Save, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface OCRPreviewProps {
  imageUrl: string;
  initialText: string;
  onTextChange: (text: string) => void;
  confidence: number;
}

export function OCRPreview({ imageUrl, initialText, onTextChange, confidence }: OCRPreviewProps) {
  const [scale, setScale] = useState(1.0);
  const [text, setText] = useState(initialText);

  return (
    <div className="flex flex-col md:flex-row h-[600px] border rounded-xl overflow-hidden bg-card shadow-sm">
      
      {/* Left Panel: Image Viewer */}
      <div className="w-full md:w-1/2 flex flex-col border-b md:border-b-0 md:border-r">
        <div className="bg-muted/30 p-2 border-b flex items-center justify-between">
          <span className="text-sm font-medium px-2 flex items-center gap-2">
            Original Scan
          </span>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" onClick={() => setScale(Math.max(0.5, scale - 0.25))} className="h-7 w-7">
               <ZoomOut className="w-3.5 h-3.5" />
            </Button>
            <span className="text-xs font-mono w-10 text-center">{Math.round(scale * 100)}%</span>
            <Button variant="ghost" size="icon" onClick={() => setScale(Math.min(3, scale + 0.25))} className="h-7 w-7">
               <ZoomIn className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
        <div className="flex-1 overflow-auto bg-black/5 dark:bg-black/40 flex items-center justify-center p-4 custom-scrollbar relative">
           <div 
             className="bg-white shadow-md border origin-center transition-transform"
             style={{ 
               transform: `scale(${scale})`, 
               width: "400px", 
               height: "500px",
               backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 19px, #e5e7eb 20px)',
               backgroundSize: '100% 20px'
             }}
           >
              {/* Mock Image Representation */}
              <div className="p-8 font-serif text-[8px] leading-[20px] text-black/60 opacity-50 select-none">
                 {initialText.split('\n').map((line, i) => (
                    <div key={i}>{line || <br/>}</div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      {/* Right Panel: OCR Text Editor */}
      <div className="w-full md:w-1/2 flex flex-col bg-card">
        <div className="bg-muted/30 p-2 border-b flex items-center justify-between">
           <div className="flex items-center gap-3 px-2">
             <span className="text-sm font-medium">Extracted Text</span>
             <span className={`text-xs px-2 py-0.5 rounded-full font-semibold border ${
                confidence >= 85 ? "bg-success/15 text-success border-success/30" : 
                confidence >= 60 ? "bg-warning/15 text-warning border-warning/30" : 
                "bg-danger/15 text-danger border-danger/30"
             }`}>
                {confidence}% Confidence
             </span>
           </div>
           
           <div className="flex gap-1 text-muted-foreground mr-1">
             <Button variant="ghost" size="icon" title="Reset Text" onClick={() => setText(initialText)} className="h-7 w-7 text-muted-foreground">
                <RefreshCw className="h-3.5 w-3.5" />
             </Button>
             <Button variant="ghost" size="sm" onClick={() => onTextChange(text)} className="h-7 text-xs font-medium gap-1.5 px-3">
               <Save className="w-3.5 h-3.5" /> Save Edits
             </Button>
           </div>
        </div>
        
        <div className="flex-1 p-0">
           <Textarea 
             className="w-full h-full border-none focus-visible:ring-0 resize-none px-6 py-6 font-mono text-sm leading-relaxed custom-scrollbar bg-transparent"
             value={text}
             onChange={(e) => setText(e.target.value)}
             spellCheck={false}
           />
        </div>
      </div>

    </div>
  );
}
