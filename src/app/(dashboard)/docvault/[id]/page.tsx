"use client";

import { use } from "react";
import { useDocument } from "@/hooks/useDocuments";
import { PageHeader } from "@/components/shared/PageHeader";
import { HashBadge } from "@/components/docvault/HashBadge";
import { SignatureBadge } from "@/components/docvault/SignatureBadge";
import { DocViewer } from "@/components/docvault/DocViewer";
import { formatFileSize, formatDate } from "@/lib/utils/formatters";
import { useAuth } from "@/lib/auth/useAuth";
import { Role } from "@/types/auth.types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Download, Trash2, FileText, Info, Building2, UserCircle, Cpu } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { docVaultApi } from "@/lib/api/docvault.api";

export default function DocumentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: document, isLoading, isError } = useDocument(id);
  const { can, hasRole } = useAuth();
  const router = useRouter();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  if (isLoading) {
    return <div className="p-8 animate-pulse flex flex-col gap-8">
      <div className="h-16 bg-muted rounded-xl w-3/4"></div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-[600px] bg-muted rounded-xl"></div>
        <div className="h-[400px] bg-muted rounded-xl"></div>
      </div>
    </div>;
  }

  if (isError || !document) {
    return <div className="p-8">
      <EmptyState title="Document Not Found" description="The document you are looking for does not exist or you don't have permission." />
    </div>;
  }

  const handleDelete = async () => {
    try {
      await docVaultApi.deleteDocuments([id]);
      toast.success("Document deleted");
      router.push("/docvault");
    } catch {
      toast.error("Failed to delete document");
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-[1600px] mx-auto h-full flex flex-col">
      <PageHeader 
        title={document.title}
        icon={<FileText className="w-6 h-6" />}
        breadcrumbs={[
          { label: "DocVault", href: "/docvault" },
          { label: "Library", href: "/docvault" },
          { label: "Document Details" },
        ]}
        actions={
          <>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Download Output
            </Button>
            {hasRole(Role.ADMIN) && can("delete_documents") && (
              <Button variant="destructive" className="gap-2" onClick={() => setShowDeleteDialog(true)}>
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
            )}
          </>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 flex-1 min-h-[600px] pb-6">
        
        {/* Left Panel: PDF Viewer */}
        <div className="xl:col-span-2 h-full min-h-[500px]">
          <DocViewer url={document.fileUrl} verificationStatus={document.verificationStatus} />
        </div>

        {/* Right Panel: Metadata & Verification */}
        <div className="space-y-6">
          
          <Card className="shadow-sm border-border">
            <CardHeader className="pb-3 border-b bg-muted/20">
              <CardTitle className="text-lg flex items-center gap-2">
                <Info className="w-5 h-5 text-primary" />
                Document Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-5 space-y-5">
              
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Classification</p>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="inline-flex items-center rounded-md bg-secondary/15 px-2.5 py-0.5 text-sm font-semibold text-secondary">
                    {document.metadata.type}
                  </span>
                  <span className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-0.5 text-sm font-semibold text-primary">
                    {document.metadata.accessLevel}
                  </span>
                  {document.source === "digiscan" && (
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-violet-100 px-2.5 py-0.5 text-sm font-semibold text-violet-700 dark:bg-violet-900/40 dark:text-violet-300">
                      <Cpu className="w-3.5 h-3.5" /> Via DigiScan
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase flex items-center gap-1.5"><Building2 className="w-3 h-3"/> Department</p>
                  <p className="font-medium text-sm">{document.metadata.department}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase">Size</p>
                  <p className="font-medium text-sm">{formatFileSize(document.fileSize)}</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase flex items-center gap-1.5"><UserCircle className="w-3 h-3"/> Uploaded By</p>
                    <p className="font-medium text-sm">{document.uploaderName}</p>
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="text-xs text-muted-foreground uppercase">Date</p>
                    <p className="font-medium text-sm">{formatDate(document.uploadDate)}</p>
                  </div>
                </div>
              </div>

            </CardContent>
          </Card>

          <Card className="shadow-sm border-border">
            <CardHeader className="pb-3 border-b bg-muted/20">
              <CardTitle className="text-lg flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-primary" />
                Proof of Trust
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-5 space-y-5">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-sm">Integrity Check</p>
                  <HashBadge 
                    documentId={document.id} 
                    storedHash={document.hash} 
                    fileUrl={document.fileUrl}
                    currentStatus={document.verificationStatus}
                  />
                </div>
                <div className="bg-muted p-3 rounded-lg border">
                  <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-semibold">Immutable Hash (SHA-256)</p>
                  <p className="text-xs font-mono break-all text-foreground/80 leading-relaxed">
                    {document.hash}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <p className="font-semibold text-sm">Author Signature</p>
                <SignatureBadge status={document.signatureStatus || "Unsigned"} />
              </div>

            </CardContent>
          </Card>

        </div>
      </div>

      <ConfirmDialog 
        open={showDeleteDialog} 
        onOpenChange={setShowDeleteDialog}
        title="Delete Document"
        description="Are you sure you want to permanently delete this document and its verification history? This action cannot be undone."
        onConfirm={handleDelete}
        variant="destructive"
        confirmText="Delete"
      />
    </div>
  );
}

// Helper icon
const ShieldAlert = ({ className }: {className?: string}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>;
