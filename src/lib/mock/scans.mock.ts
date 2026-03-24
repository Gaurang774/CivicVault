import { ScanJob, PipelineStep, StepStatus } from "@/types/scan.types";

export const MOCK_SCANS: ScanJob[] = [
  {
    id: "scan_101",
    fileName: "scan_property_deed_001.jpg",
    uploadDate: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    fileUrl: "/mock-docs/placeholder.pdf",
    currentStep: "Classify",
    stepStatuses: {
      Upload: "done",
      OCR: "done",
      Classify: "waiting", // pending user review
      Store: "waiting"
    },
    ocrResult: {
      text: "WARRANTY DEED\n\nTHIS INDENTURE, made this 15th day of October, 2025, between JOHN DOE, of the City of Metropolis, State of Fiction...\n\nWITNESSETH, That the said party of the first part, for and in consideration of the sum of Ten Dollars ($10.00)...",
      confidence: 89
    },
    classifyResult: {
      primaryType: "Property Deed",
      confidence: 94,
      suggestions: ["Contract", "Legal Notice"]
    }
  },
  {
    id: "scan_102",
    fileName: "img_receipt_tax_44.png",
    uploadDate: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    fileUrl: "/mock-docs/placeholder.pdf",
    currentStep: "Store",
    stepStatuses: {
      Upload: "done",
      OCR: "done",
      Classify: "done",
      Store: "done"
    }
  },
  {
    id: "scan_103",
    fileName: "blurred_document_99.pdf",
    uploadDate: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    fileUrl: "/mock-docs/placeholder.pdf",
    currentStep: "OCR",
    stepStatuses: {
      Upload: "done",
      OCR: "error",
      Classify: "waiting",
      Store: "waiting"
    }
  }
];
