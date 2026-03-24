import { Document, DocFilters, VerificationStatus } from "@/types/document.types";
import { MOCK_DOCUMENTS } from "@/lib/mock/documents.mock";
import { apiClient } from "./axios";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== "false";

// Helper to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const docVaultApi = {
  getDocuments: async (filters: Partial<DocFilters> = {}): Promise<Document[]> => {
    if (USE_MOCK) {
      await delay(600);
      let results = [...MOCK_DOCUMENTS];
      
      if (filters.search) {
        const query = filters.search.toLowerCase();
        results = results.filter(d => 
          d.title.toLowerCase().includes(query) || 
          d.metadata.tags.some(t => t.toLowerCase().includes(query))
        );
      }
      if (filters.department) {
        results = results.filter(d => d.metadata.department === filters.department);
      }
      if (filters.type) {
        results = results.filter(d => d.metadata.type === filters.type);
      }
      if (filters.verificationStatus) {
        results = results.filter(d => d.verificationStatus === filters.verificationStatus);
      }
      
      return results;
    }
    const response = await apiClient.get<Document[]>('/api/v1/documents', { params: filters });
    return response.data;
  },

  getDocument: async (id: string): Promise<Document> => {
    if (USE_MOCK) {
      await delay(400);
      const doc = MOCK_DOCUMENTS.find(d => d.id === id);
      if (!doc) throw new Error("Document not found");
      return doc;
    }
    const response = await apiClient.get<Document>(`/api/v1/documents/${id}`);
    return response.data;
  },

  verifyDocument: async (id: string, computedHash: string): Promise<VerificationStatus> => {
    if (USE_MOCK) {
      await delay(1200); // simulate heavy hash verification
      const doc = MOCK_DOCUMENTS.find(d => d.id === id);
      if (!doc) throw new Error("Document not found");
      
      if (doc.hash === computedHash) {
        return "Verified";
      }
      return "Tampered";
    }
    const response = await apiClient.post<{ status: VerificationStatus }>(`/api/v1/documents/${id}/verify`, { hash: computedHash });
    return response.data.status;
  },
  
  uploadDocument: async (formData: FormData): Promise<Document> => {
    if (USE_MOCK) {
      await delay(1500);
      const newDoc: Document = {
        id: `doc_${Date.now()}`,
        title: formData.get("title") as string || "Untitled Document",
        uploadDate: new Date().toISOString(),
        uploaderId: "usr_active",
        uploaderName: "Current User",
        fileSize: (formData.get("file") as File)?.size || 1024,
        fileUrl: "/mock-docs/placeholder.pdf",
        hash: formData.get("hash") as string || "pending",
        verificationStatus: "Pending",
        metadata: {
          department: formData.get("department") as string || "General",
          type: formData.get("type") as string || "Other",
          tags: (formData.get("tags") as string)?.split(",") || [],
          accessLevel: (formData.get("accessLevel") as "Public" | "Restricted" | "Confidential") || "Restricted",
        },
        source: "manual",
        signatureStatus: "Unsigned"
      };
      
      // In a real app we'd just return the doc, but for mock let's add it to the static array temporarily
      // so we can see it during the session.
      MOCK_DOCUMENTS.unshift(newDoc);
      return newDoc;
    }
    
    const response = await apiClient.post<Document>('/api/v1/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  deleteDocuments: async (ids: string[]): Promise<void> => {
    if (USE_MOCK) {
      await delay(800);
      ids.forEach(id => {
        const index = MOCK_DOCUMENTS.findIndex(d => d.id === id);
        if (index !== -1) MOCK_DOCUMENTS.splice(index, 1);
      });
      return;
    }
    await apiClient.post('/api/v1/documents/delete', { ids });
  }
};
