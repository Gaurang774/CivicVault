import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { digiScanApi } from "@/lib/api/digiscan.api";
import { useScanStore } from "@/store/scanStore";

export function useScanHistory() {
  const setScanJobs = useScanStore(state => state.setScanJobs);

  return useQuery({
    queryKey: ["scans"],
    queryFn: async () => {
      const data = await digiScanApi.getScanHistory();
      setScanJobs(data);
      return data;
    },
  });
}

export function useScanJob(id: string) {
  return useQuery({
    queryKey: ["scan", id],
    queryFn: () => digiScanApi.getScanJob(id),
    enabled: !!id,
    refetchInterval: (query) => {
      // Poll if job is active
      const job = query.state.data;
      if (job && (job.currentStep === "Upload" || job.currentStep === "OCR" || (job.currentStep === "Classify" && job.stepStatuses.Classify === "active"))) {
        return 2000;
      }
      return false;
    }
  });
}
