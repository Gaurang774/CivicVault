"use client";

import { useAuth } from "@/lib/auth/useAuth";
import { Role } from "@/types/auth.types";
import { PageHeader } from "@/components/shared/PageHeader";
import { Activity, Search, ShieldAlert, Download, ArrowUpDown, ChevronDown, CheckCircle2 } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const AUDIT_LOGS = [
  { id: "log_001", user: "Admin User", action: "GRANT_ACCESS", target: "Jane Doe (DEPT_HEAD)", timestamp: "2026-03-24T10:15:32Z", status: "Success", severity: "High" },
  { id: "log_002", user: "Jane Doe", action: "VERIFY_DOCUMENT", target: "doc_1 (Zoning Report)", timestamp: "2026-03-24T09:42:15Z", status: "Success", severity: "Medium" },
  { id: "log_003", user: "John Smith", action: "DOWNLOAD_CONFIDENTIAL", target: "doc_3 (Mayoral Budget)", timestamp: "2026-03-24T09:15:02Z", status: "Blocked", severity: "High" },
  { id: "log_004", user: "SYSTEM_SCANNER", action: "OCR_PIPELINE_START", target: "scan_101", timestamp: "2026-03-24T08:30:00Z", status: "Success", severity: "Low" },
  { id: "log_005", user: "Admin User", action: "UPDATE_SYSTEM_POLICY", target: "Global retention rules", timestamp: "2026-03-23T16:05:11Z", status: "Success", severity: "Critical" },
];

export default function AuditLogPage() {
  const { hasRole } = useAuth();

  if (!hasRole(Role.ADMIN)) {
    return (
      <div className="p-8 max-w-5xl mx-auto flex flex-col items-center pt-24">
        <ShieldAlert className="w-16 h-16 text-danger mb-4" />
        <h2 className="text-2xl font-bold mb-2">Access Restricted</h2>
        <p className="text-muted-foreground text-center max-w-md">
          Only system administrators can view the immutable audit logs.
        </p>
      </div>
    );
  }

  const getSeverityBadge = (sev: string) => {
    switch (sev) {
      case "Critical": return <Badge variant="outline" className="bg-danger/20 text-danger border-danger/50 text-[10px] uppercase font-bold px-1.5 py-0">Critical</Badge>;
      case "High": return <Badge variant="outline" className="bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30 text-[10px] uppercase font-bold px-1.5 py-0">High</Badge>;
      case "Medium": return <Badge variant="outline" className="bg-warning/20 text-warning border-warning/50 text-[10px] uppercase font-bold px-1.5 py-0">Medium</Badge>;
      default: return <Badge variant="outline" className="bg-muted text-muted-foreground border-border text-[10px] uppercase font-bold px-1.5 py-0">Low</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    if (status === "Blocked" || status === "Failed") return <ShieldAlert className="w-4 h-4 text-danger" />;
    return <CheckCircle2 className="w-4 h-4 text-success" />;
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
      <PageHeader 
        title="Immutable Audit Tapes"
        description="System-wide tracking of all document accesses, verifications, and permission changes."
        icon={<Activity className="w-6 h-6" />}
        actions={
          <Button variant="outline" className="gap-2 shadow-sm">
             <Download className="w-4 h-4" /> Export CSV
          </Button>
        }
      />

      <div className="bg-card border rounded-xl shadow-sm overflow-hidden mb-8">
        <div className="p-4 border-b flex flex-col md:flex-row gap-4 items-center justify-between bg-muted/20">
           <div className="relative w-full md:w-[400px]">
             <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
             <Input placeholder="Search event IDs, actions, or users..." className="pl-9 h-10 w-full" />
           </div>
           
           <div className="flex items-center gap-3 w-full md:w-auto">
             <Button variant="outline" size="sm" className="h-10 border-dashed text-muted-foreground bg-background">
               <span className="mr-2">Severity:</span> All <ChevronDown className="w-4 h-4 ml-2 opacity-50" />
             </Button>
           </div>
        </div>

        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[120px]">Event ID</TableHead>
              <TableHead>
                <Button variant="ghost" className="p-0 font-semibold h-auto hover:bg-transparent -ml-4 pl-4">
                  Timestamp (UTC) <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>User / Principal</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Target Resource</TableHead>
              <TableHead>Severity</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {AUDIT_LOGS.map((log) => (
              <TableRow key={log.id} className="hover:bg-muted/30 transition-colors">
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {log.id}
                </TableCell>
                <TableCell className="text-sm">
                  {new Date(log.timestamp).toLocaleString(undefined, {
                     year: 'numeric', month: 'short', day: 'numeric',
                     hour: '2-digit', minute: '2-digit', second: '2-digit'
                  })}
                </TableCell>
                <TableCell className="font-medium text-sm">
                  {log.user}
                </TableCell>
                <TableCell>
                   <div className="flex items-center gap-2">
                     {getStatusIcon(log.status)}
                     <span className="text-xs font-semibold font-mono tracking-tight bg-muted px-2 py-0.5 rounded border">
                       {log.action}
                     </span>
                   </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground truncate max-w-[200px]" title={log.target}>
                  {log.target}
                </TableCell>
                <TableCell>
                  {getSeverityBadge(log.severity)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
