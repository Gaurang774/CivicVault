import { create } from 'zustand';
import { ScanJob, PipelineStep, StepStatus, OCRResult, ClassifyResult } from '@/types/scan.types';

interface ScanStore {
  scanJobs: ScanJob[];
  setScanJobs: (jobs: ScanJob[]) => void;
  addScanJob: (job: ScanJob) => void;
  updateScanJob: (id: string, patch: Partial<ScanJob>) => void;
  updateStepStatus: (jobId: string, step: PipelineStep, status: StepStatus) => void;
  removeJob: (id: string) => void;
}

export const useScanStore = create<ScanStore>((set) => ({
  scanJobs: [],
  setScanJobs: (jobs) => set({ scanJobs: jobs }),
  addScanJob: (job) => set((state) => ({ scanJobs: [job, ...state.scanJobs] })),
  updateScanJob: (id, patch) =>
    set((state) => ({
      scanJobs: state.scanJobs.map((j) => (j.id === id ? { ...j, ...patch } : j)),
    })),
  updateStepStatus: (jobId, step, status) =>
    set((state) => ({
      scanJobs: state.scanJobs.map((j) =>
        j.id === jobId
          ? {
              ...j,
              currentStep: step,
              stepStatuses: { ...j.stepStatuses, [step]: status },
            }
          : j
      ),
    })),
  removeJob: (id) => set((state) => ({ scanJobs: state.scanJobs.filter(j => j.id !== id) }))
}));
