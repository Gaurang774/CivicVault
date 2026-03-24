"use client";

import { useEffect, useState } from "react";
import { useDocStore } from "@/store/docStore";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, FilterX, Building2, FileText, ShieldAlert } from "lucide-react";
import { VerificationStatus } from "@/types/document.types";
import { useDebounce } from "@/hooks/useDebounce";

export function DocFilters() {
  const { filters, setFilters, resetFilters } = useDocStore();
  
  // Local state for immediate typing feedback
  const [searchTerm, setSearchTerm] = useState(filters.search);
  const debouncedSearch = useDebounce(searchTerm, 300);

  // Sync debounced search to store
  useEffect(() => {
    setFilters({ search: debouncedSearch });
  }, [debouncedSearch, setFilters]);

  // Search term changes handle directly in the input, no need to sync back blindly


  const hasActiveFilters = filters.search !== "" || filters.department !== null || filters.type !== null || filters.verificationStatus !== null;

  return (
    <div className="bg-card border shadow-sm rounded-xl p-4 mb-6 transition-all">
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
        
        {/* Search */}
        <div className="md:col-span-2 lg:col-span-2 relative">
          <Label className="sr-only">Search</Label>
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search titles, tags, IDs..." 
            className="pl-9 bg-muted/30 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Department Filter */}
        <div className="relative">
          <Select 
            value={filters.department || "all"} 
            onValueChange={(val) => setFilters({ department: val === "all" ? null : val })}
          >
            <SelectTrigger className="w-full bg-muted/30 pl-8">
              <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="City Council">City Council</SelectItem>
              <SelectItem value="Urban Planning">Urban Planning</SelectItem>
              <SelectItem value="Finance">Finance</SelectItem>
              <SelectItem value="Procurement">Procurement</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Document Type Filter */}
        <div className="relative">
          <Select 
            value={filters.type || "all"} 
            onValueChange={(val) => setFilters({ type: val === "all" ? null : val })}
          >
            <SelectTrigger className="w-full bg-muted/30 pl-8">
              <FileText className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <SelectValue placeholder="Doc Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Meeting Minutes">Meeting Minutes</SelectItem>
              <SelectItem value="Resolution">Resolution</SelectItem>
              <SelectItem value="Contract">Contract</SelectItem>
              <SelectItem value="Financial Report">Financial Report</SelectItem>
              <SelectItem value="Permit">Permit</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Select 
              value={filters.verificationStatus || "all"} 
              onValueChange={(val) => setFilters({ verificationStatus: val === "all" ? null : val as VerificationStatus })}
            >
              <SelectTrigger className="w-full bg-muted/30 pl-8">
                <ShieldAlert className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Verified">Verified</SelectItem>
                <SelectItem value="Tampered">Tampered</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {hasActiveFilters && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={resetFilters}
              title="Clear filters"
              className="text-muted-foreground hover:text-destructive shrink-0"
            >
              <FilterX className="h-4 w-4" />
            </Button>
          )}
        </div>

      </div>
    </div>
  );
}
