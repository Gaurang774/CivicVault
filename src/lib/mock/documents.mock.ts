import { Document } from "@/types/document.types";

export const MOCK_DOCUMENTS: Document[] = [
  {
    id: "doc_1",
    title: "City Council Minutes - Feb 2026.pdf",
    uploadDate: "2026-02-15T10:30:00Z",
    uploaderId: "usr_operator1",
    uploaderName: "Michael Rodriguez",
    fileSize: 1048576 * 2.5, // 2.5MB
    fileUrl: "/mock-docs/minutes.pdf",
    hash: "a3f5c8b9d2e1f4a6b8c7d9e0f3a2b5c8d1e4f7a9b2c5d8e1f4a7b0c3d6e9f2a5",
    verificationStatus: "Verified",
    metadata: {
      department: "City Council",
      type: "Meeting Minutes",
      tags: ["governance", "public record"],
      accessLevel: "Public"
    },
    source: "manual",
    signatureStatus: "Digitally Signed"
  },
  {
    id: "doc_2",
    title: "Zoning Board Resolution 24-B.pdf",
    uploadDate: "2026-03-01T14:15:00Z",
    uploaderId: "usr_operator1",
    uploaderName: "Michael Rodriguez",
    fileSize: 524288, // 500KB
    fileUrl: "/mock-docs/resolution.pdf",
    hash: "INVALID_HASH_SIMULATION_8f2a5c9e1b4d7",
    verificationStatus: "Tampered",
    metadata: {
      department: "Urban Planning",
      type: "Resolution",
      tags: ["zoning", "commercial"],
      accessLevel: "Public"
    },
    source: "manual",
    signatureStatus: "Signature Expired"
  },
  {
    id: "doc_3",
    title: "Vendor Contract - Acme Tech.pdf",
    uploadDate: "2026-03-20T09:45:00Z",
    uploaderId: "usr_admin1",
    uploaderName: "Sarah Chen",
    fileSize: 1048576 * 4.1, // 4.1MB
    fileUrl: "/mock-docs/contract.pdf",
    hash: "pending_hash_generation",
    verificationStatus: "Pending",
    metadata: {
      department: "Procurement",
      type: "Contract",
      tags: ["vendor", "IT", "confidential"],
      accessLevel: "Confidential"
    },
    source: "digiscan",
    signatureStatus: "Unsigned"
  },
  {
    id: "doc_4",
    title: "Q1 2026 Budget Report.pdf",
    uploadDate: "2026-03-22T16:20:00Z",
    uploaderId: "usr_admin1",
    uploaderName: "Sarah Chen",
    fileSize: 1048576 * 8.2, // 8.2MB
    fileUrl: "/mock-docs/budget.pdf",
    hash: "b8c7d9e0f3a2b5c8d1e4f7a9b2c5d8e1f4a7b0c3d6e9f2a5a3f5c8b9d2e1f4a6",
    verificationStatus: "Verified",
    metadata: {
      department: "Finance",
      type: "Financial Report",
      tags: ["budget", "Q1", "2026"],
      accessLevel: "Restricted"
    },
    source: "manual",
    signatureStatus: "Digitally Signed"
  }
];
