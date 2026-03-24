import { ScanJob, PipelineStep } from "@/types/scan.types";
import { MOCK_SCANS } from "@/lib/mock/scans.mock";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== "false";
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const digiScanApi = {
  getScanHistory: async (): Promise<ScanJob[]> => {
    if (USE_MOCK) {
      await delay(500);
      return [...MOCK_SCANS];
    }
    return []; // Replace with actual API call
  },

  getScanJob: async (id: string): Promise<ScanJob> => {
    if (USE_MOCK) {
      await delay(400);
      const job = MOCK_SCANS.find(s => s.id === id);
      if (!job) throw new Error("Scan job not found");
      return job;
    }
    return {} as ScanJob;
  },

  uploadScan: async (file: File): Promise<ScanJob> => {
    if (USE_MOCK) {
      await delay(1000);
      const newJob: ScanJob = {
        id: `scan_${Date.now()}`,
        fileName: file.name,
        uploadDate: new Date().toISOString(),
        fileUrl: URL.createObjectURL(file),
        currentStep: "Upload",
        stepStatuses: {
          Upload: "active",
          OCR: "waiting",
          Classify: "waiting",
          Store: "waiting"
        }
      };
      MOCK_SCANS.unshift(newJob);
      return newJob;
    }
    return {} as ScanJob;
  },

  simulatePipelineProgress: async (jobId: string, onProgress: (step: PipelineStep, status: "waiting" | "active" | "done" | "error") => void) => {
    if (!USE_MOCK) return;
    
    // Simulate Upload completion
    await delay(1000);
    onProgress("Upload", "done");
    
    // Simulate OCR
    onProgress("OCR", "active");
    await delay(2500);
    onProgress("OCR", "done");

    // Simulate Classification
    onProgress("Classify", "active");
    await delay(1500);
    
    const job = MOCK_SCANS.find(s => s.id === jobId);
    if (job) {
      job.ocrResult = {
        text: "MOCK EXTRACTED TEXT:\n\nThis is auto-generated text from the DigiScan pipeline simulation. The OCR engine has detected paragraph structures and key-value pairs.",
        confidence: 90
      };
      job.classifyResult = {
        primaryType: "Meeting Minutes",
        confidence: 85,
        suggestions: ["Report", "Memo"]
      };
      job.currentStep = "Classify";
    }
    
    onProgress("Classify", "done"); // Wait for user review now
  }
};
