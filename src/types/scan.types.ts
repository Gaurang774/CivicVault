export type PipelineStep = "Upload" | "OCR" | "Classify" | "Store";
export type StepStatus = "waiting" | "active" | "done" | "error";

export interface OCRResult {
  text: string;
  confidence: number;
}

export interface ClassifyResult {
  primaryType: string;
  confidence: number; // 0 to 100
  suggestions: string[];
}

export interface ScanJob {
  id: string;
  fileName: string;
  uploadDate: string;
  fileUrl: string;
  currentStep: PipelineStep;
  stepStatuses: Record<PipelineStep, StepStatus>;
  ocrResult?: OCRResult;
  classifyResult?: ClassifyResult;
}
