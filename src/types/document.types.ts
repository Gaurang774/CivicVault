export type DocumentAccessLevel = "Public" | "Restricted" | "Confidential";
export type VerificationStatus = "Verified" | "Tampered" | "Pending";

export interface DocumentMetadata {
  department: string;
  type: string;
  tags: string[];
  accessLevel: DocumentAccessLevel;
}

export interface Document {
  id: string;
  title: string;
  uploadDate: string;
  uploaderId: string;
  uploaderName: string;
  fileSize: number; // in bytes
  fileUrl: string;
  hash: string;
  verificationStatus: VerificationStatus;
  metadata: DocumentMetadata;
  source: "manual" | "digiscan";
  signatureStatus?: "Digitally Signed" | "Unsigned" | "Signature Expired";
}

export interface DocFilters {
  search: string;
  department: string | null;
  type: string | null;
  verificationStatus: VerificationStatus | null;
  dateRange: {
    from: string | null;
    to: string | null;
  };
}
