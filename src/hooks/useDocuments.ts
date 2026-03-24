import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { docVaultApi } from "@/lib/api/docvault.api";
import { DocFilters, Document } from "@/types/document.types";
import { toast } from "sonner";
import { useDocStore } from "@/store/docStore";

export function useDocuments(filters?: Partial<DocFilters>) {
  const setDocuments = useDocStore(state => state.setDocuments);

  return useQuery({
    queryKey: ["documents", filters],
    queryFn: async () => {
      const data = await docVaultApi.getDocuments(filters);
      setDocuments(data);
      return data;
    },
  });
}

export function useDocument(id: string) {
  return useQuery({
    queryKey: ["document", id],
    queryFn: () => docVaultApi.getDocument(id),
    enabled: !!id,
  });
}

export function useVerifyDocument() {
  const queryClient = useQueryClient();
  const updateStoreDocument = useDocStore(state => state.updateDocument);

  return useMutation({
    mutationFn: ({ id, hash }: { id: string; hash: string }) => 
      docVaultApi.verifyDocument(id, hash),
    onSuccess: (status, variables) => {
      // Update store
      updateStoreDocument(variables.id, { verificationStatus: status });
      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["document", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      
      if (status === "Verified") {
        toast.success("Document verification successful");
      } else {
        toast.error("Hash mismatch — Potential Tampering Detected");
      }
    },
    onError: () => {
      toast.error("Failed to verify document");
    }
  });
}
