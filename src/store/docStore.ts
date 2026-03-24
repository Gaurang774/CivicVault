import { create } from 'zustand';
import { Document, DocFilters } from '@/types/document.types';

export const initialFilters: DocFilters = {
  search: '',
  department: null,
  type: null,
  verificationStatus: null,
  dateRange: { from: null, to: null },
};

interface DocStore {
  documents: Document[];
  setDocuments: (docs: Document[]) => void;
  addDocument: (doc: Document) => void;
  updateDocument: (id: string, patch: Partial<Document>) => void;
  removeDocument: (id: string) => void;
  filters: DocFilters;
  setFilters: (filters: Partial<DocFilters>) => void;
  resetFilters: () => void;
}

export const useDocStore = create<DocStore>((set) => ({
  documents: [],
  setDocuments: (docs) => set({ documents: docs }),
  addDocument: (doc) => set((state) => ({ documents: [doc, ...state.documents] })),
  updateDocument: (id, patch) =>
    set((state) => ({
      documents: state.documents.map((d) => (d.id === id ? { ...d, ...patch } : d)),
    })),
  removeDocument: (id) =>
    set((state) => ({
      documents: state.documents.filter((d) => d.id !== id),
    })),
  filters: initialFilters,
  setFilters: (filters) =>
    set((state) => ({ filters: { ...state.filters, ...filters } })),
  resetFilters: () => set({ filters: initialFilters }),
}));
