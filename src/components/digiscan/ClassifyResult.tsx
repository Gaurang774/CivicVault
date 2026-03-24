"use client";

import { ClassifyResult as ResultType } from "@/types/scan.types";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BrainCircuit, Cpu, Zap } from "lucide-react";

interface ClassifyResultProps {
  result: ResultType;
  selectedType: string;
  onTypeChange: (type: string) => void;
}

export function ClassifyResult({ result, selectedType, onTypeChange }: ClassifyResultProps) {
  
  const getConfidenceColor = (conf: number) => {
    if (conf >= 85) return 'bg-success';
    if (conf >= 60) return 'bg-warning';
    return 'bg-danger';
  };

  return (
    <div className="bg-card border shadow-sm rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4 text-primary">
         <BrainCircuit className="w-5 h-5" />
         <h3 className="font-bold text-lg">AI Classification</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* ML Prediction Visual */}
        <div className="space-y-4 bg-muted/30 p-4 rounded-lg border">
           <div>
              <div className="flex justify-between items-end mb-1">
                 <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Primary Prediction</span>
                 <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                   {result.primaryType}
                 </span>
              </div>
              <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
                <div 
                  className={`h-full ${getConfidenceColor(result.confidence)} transition-all`} 
                  style={{ width: `${result.confidence}%` }} 
                />
              </div>
              <div className="flex justify-end mt-1">
                 <span className="text-xs font-medium text-muted-foreground">{result.confidence}% Match</span>
              </div>
           </div>
           
           <div className="space-y-2 pt-2 border-t">
             <p className="text-[10px] uppercase font-bold text-muted-foreground">Alternative Suggestions:</p>
             <div className="flex flex-wrap gap-2">
               {result.suggestions.map((s, i) => (
                 <button 
                    key={i}
                    onClick={() => onTypeChange(s)}
                    className="text-xs bg-background border px-2.5 py-1 rounded-md hover:border-primary/50 hover:text-primary transition-colors cursor-pointer"
                 >
                   {s}
                 </button>
               ))}
             </div>
           </div>
        </div>

        {/* User Override Select */}
        <div className="space-y-4">
           <div className="space-y-2">
             <Label className="text-base">Confirm Document Type</Label>
             <p className="text-xs text-muted-foreground pb-2">Review the AI prediction and change it if incorrect.</p>
             <Select value={selectedType} onValueChange={(val) => onTypeChange(val as string)}>
               <SelectTrigger className="w-full font-medium h-11 bg-background">
                 <SelectValue />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="Meeting Minutes">Meeting Minutes</SelectItem>
                 <SelectItem value="Property Deed">Property Deed</SelectItem>
                 <SelectItem value="Resolution">Resolution</SelectItem>
                 <SelectItem value="Contract">Contract</SelectItem>
                 <SelectItem value="Financial Report">Financial Report</SelectItem>
                 <SelectItem value="Permit">Permit</SelectItem>
                 <SelectItem value="Legal Notice">Legal Notice</SelectItem>
                 <SelectItem value="Other">Other</SelectItem>
               </SelectContent>
             </Select>
           </div>
           
           {selectedType !== result.primaryType && (
              <div className="p-3 bg-secondary/10 border border-secondary/20 rounded-md flex gap-3 text-sm text-secondary-foreground items-start">
                 <Zap className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                 <div>
                   <p className="font-semibold text-secondary">Manual Override Active</p>
                   <p className="text-xs opacity-90 mt-0.5">Your correction will help train future classification models.</p>
                 </div>
              </div>
           )}
        </div>

      </div>
    </div>
  );
}
