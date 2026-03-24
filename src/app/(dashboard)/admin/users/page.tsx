"use client";

import { useAuth } from "@/lib/auth/useAuth";
import { Role } from "@/types/auth.types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MOCK_USERS } from "@/lib/mock/users.mock";
import { PageHeader } from "@/components/shared/PageHeader";
import { Users, Search, Play, ShieldAlert, ArrowUpDown, ChevronDown } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/EmptyState";

export default function UserManagementPage() {
  const { hasRole } = useAuth();

  // Route guarding strictly to ADMIN
  if (!hasRole(Role.ADMIN)) {
    return (
      <div className="p-8 max-w-5xl mx-auto flex flex-col items-center pt-24">
        <ShieldAlert className="w-16 h-16 text-danger mb-4" />
        <h2 className="text-2xl font-bold mb-2 text-foreground">Access Restricted</h2>
        <p className="text-muted-foreground text-center max-w-md">
          You do not have the required administrative privileges to view the user management dashboard.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
      <PageHeader 
        title="Directory & Access Control"
        description="Manage civic staff accounts, departments, and role-based access limits."
        icon={<Users className="w-6 h-6" />}
        actions={
          <Button className="bg-primary hover:bg-primary/90 text-white shadow-sm gap-2">
             <Users className="w-4 h-4" /> Invite Staff Member
          </Button>
        }
      />

      <div className="bg-card border rounded-xl shadow-sm overflow-hidden mb-8">
        <div className="p-4 border-b flex flex-col md:flex-row gap-4 items-center justify-between bg-muted/20">
           <div className="relative w-full md:w-80">
             <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
             <Input placeholder="Search named, email, or ID..." className="pl-9 h-10 w-full" />
           </div>
           
           <div className="flex items-center gap-3 w-full md:w-auto">
             <Button variant="outline" size="sm" className="h-10 border-dashed text-muted-foreground">
               <span className="mr-2">Department:</span> All <ChevronDown className="w-4 h-4 ml-2 opacity-50" />
             </Button>
             <Button variant="outline" size="sm" className="h-10 border-dashed text-muted-foreground">
               <span className="mr-2">Role:</span> All <ChevronDown className="w-4 h-4 ml-2 opacity-50" />
             </Button>
           </div>
        </div>

        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[300px]">
                <Button variant="ghost" className="p-0 font-semibold h-auto hover:bg-transparent">
                  User <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Clearance Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_USERS.map((user) => (
              <TableRow key={user.id} className="hover:bg-muted/30 transition-colors">
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-semibold text-foreground">{user.name}</span>
                    <span className="text-sm text-muted-foreground">{user.email}</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium">City Council</TableCell>
                <TableCell>
                  <span className="font-semibold text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground">{user.role}</span>
                </TableCell>
                <TableCell>
                   <Badge variant="outline" className="bg-success/15 text-success border-success/30 font-semibold text-xs py-0.5">
                     Active
                   </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">
                    Edit Access
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
