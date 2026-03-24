import { PageHeader } from "@/components/shared/PageHeader";
import { DocUploadForm } from "@/components/docvault/DocUploadForm";
import { Upload } from "lucide-react";

export default function UploadPage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto w-full">
      <PageHeader 
        title="Secure Upload"
        description="Add a new verified document to the CivicVault registry."
        icon={<Upload className="w-6 h-6" />}
        breadcrumbs={[
          { label: "DocVault", href: "/docvault" },
          { label: "Upload" },
        ]}
      />
      
      <DocUploadForm />
    </div>
  );
}
