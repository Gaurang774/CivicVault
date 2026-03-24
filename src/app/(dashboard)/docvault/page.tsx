"use client";

import { useState } from "react";
import { useDocuments } from "@/hooks/useDocuments";
import { useDocStore } from "@/store/docStore";
import { PageHeader } from "@/components/shared/PageHeader";
import { DocFilters } from "@/components/docvault/DocFilters";
import { DocTable } from "@/components/docvault/DocTable";
import { DocumentCard } from "@/components/shared/DocumentCard";
import { Button } from "@/components/ui/button";
import { FolderOpen, LayoutGrid, List } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import Link from "next/link";
import { useAuth } from "@/lib/auth/useAuth";

export default function DocVaultLibraryPage() {
  const { filters } = useDocStore();
  const { data: documents, isLoading, isError } = useDocuments(filters);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const { can } = useAuth();

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <PageHeader 
        title="Document Library"
        description="Browse, search, and verify official government records."
        icon={<FolderOpen className="w-6 h-6" />}
        actions={
          <>
            <div className="flex items-center p-1 bg-muted rounded-lg border mr-4">
              <Button 
                variant={viewMode === "grid" ? "secondary" : "ghost"} 
                size="sm" 
                onClick={() => setViewMode("grid")}
                className="px-3"
              >
                <LayoutGrid className="w-4 h-4 mr-2" />
                Grid
              </Button>
              <Button 
                variant={viewMode === "list" ? "secondary" : "ghost"} 
                size="sm" 
                onClick={() => setViewMode("list")}
                className="px-3"
              >
                <List className="w-4 h-4 mr-2" />
                List
              </Button>
            </div>
            
            {can("upload_documents") && (
              <Link href="/docvault/upload"><Button type="button">Upload Document</Button></Link>
            )}
          </>
        }
      />

      <DocFilters />

      {isError ? (
        <EmptyState 
          title="Error Loading Documents"
          description="We couldn't reach the document server. Please try again later."
        />
      ) : isLoading && viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array(8).fill(0).map((_, i) => (
             <div key={i} className="h-56 bg-card rounded-xl border animate-pulse"></div>
          ))}
        </div>
      ) : documents?.length === 0 ? (
        <EmptyState 
          title="No documents found"
          description="Try adjusting your filters or use the global search to find what you're looking for."
          action={
             can("upload_documents") ? (
               <Link href="/docvault/upload">
                 <Button variant="outline" className="mt-4">
                   Upload a new document
                 </Button>
               </Link>
             ) : undefined
          }
        />
      ) : viewMode === "list" ? (
        <DocTable data={documents || []} isLoading={isLoading} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {documents?.map((doc) => (
             <DocumentCard key={doc.id} document={doc} />
          ))}
        </div>
      )}
    </div>
  );
}
