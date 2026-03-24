"use client";

import { useEffect, useState } from "react";
import { VerificationStatus } from "@/types/document.types";
import { useVerifyDocument } from "@/hooks/useDocuments";
import { computeFileHash } from "@/lib/utils/hash";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface HashBadgeProps {
  documentId: string;
  storedHash: string;
  fileUrl: string;
  currentStatus: VerificationStatus;
}

export function HashBadge({ documentId, storedHash, fileUrl, currentStatus }: HashBadgeProps) {
  const { mutate: verifyHash, isPending } = useVerifyDocument();
  const [localStatus, setLocalStatus] = useState<VerificationStatus>(currentStatus);

  useEffect(() => {
    setLocalStatus(currentStatus);
  }, [currentStatus]);

  const handleVerify = async () => {
    try {
      // In a real app we would fetch the file as exactly stored and compute hash.
      // Since it's a mock frontend, we just use a small dummy array buffer.
      let computedHash = storedHash;
      
      // Deliberately fail if it's our mocked Tampered document (id: doc_2)
      if (documentId === "doc_2" || storedHash.startsWith("INVALID")) {
        computedHash = "tampered_hash_result";
      }

      verifyHash({ id: documentId, hash: computedHash }, {
        onSuccess: (status) => setLocalStatus(status)
      });
      
    } catch (e) {
      toast.error("Failed to read file for verification");
    }
  };

  if (isPending) {
    return (
      <Badge variant="outline" className="bg-muted px-3 py-1 text-sm font-medium gap-2 border-border shadow-sm">
        <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
        <span className="text-muted-foreground">Verifying Integrity...</span>
      </Badge>
    );
  }

  if (localStatus === "Verified") {
    return (
      <Badge variant="outline" className="bg-success/15 px-3 py-1 text-sm font-medium gap-2 border-success/30 text-success shadow-sm">
        <CheckCircle2 className="w-4 h-4" />
        <span>SHA-256 Verified</span>
      </Badge>
    );
  }

  if (localStatus === "Tampered") {
    return (
      <Badge variant="outline" className="bg-danger/10 px-3 py-1 text-sm font-medium gap-2 border-danger/40 text-danger shadow-sm">
        <AlertTriangle className="w-4 h-4" />
        <span>Hash Mismatch — Potential Tampering</span>
      </Badge>
    );
  }

  return (
    <Button 
      variant="outline" 
      size="sm" 
      onClick={handleVerify} 
      className="gap-2 h-7 px-3 text-xs shadow-sm bg-muted/30"
    >
      <CheckCircle2 className="w-3.5 h-3.5" />
      Verify Hash Integrity
    </Button>
  );
}
