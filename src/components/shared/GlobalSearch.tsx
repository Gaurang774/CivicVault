"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Search, FileText, ScanLine, Users, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export function GlobalSearch() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback(
    (command: () => unknown) => {
      setOpen(false);
      command();
    },
    []
  );

  return (
    <>
      <Button
        variant="outline"
        className="relative h-9 w-full justify-start rounded-[0.5rem] bg-background text-sm font-normal text-muted-foreground shadow-none sm:pr-12 md:w-64 lg:w-80"
        onClick={() => setOpen(true)}
      >
        <Search className="mr-2 h-4 w-4" />
        <span className="hidden lg:inline-flex">Search CivicVault...</span>
        <span className="inline-flex lg:hidden">Search...</span>
        <kbd className="pointer-events-none absolute right-[0.3rem] top-[0.45rem] hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex text-muted-foreground">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden p-0 shadow-lg max-w-2xl border bg-card">
          <div className="flex items-center border-b px-3">
            <Search className="mr-2 h-5 w-5 shrink-0 text-muted-foreground" />
            <Input
              className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-none border-none focus-visible:ring-0 shadow-none placeholder:text-muted-foreground"
              placeholder="Type a command or search for documents..."
            />
          </div>
          <div className="max-h-[300px] overflow-y-auto p-2">
            
            <div className="mb-4">
              <h4 className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">Navigation</h4>
              <div className="space-y-1 mt-1">
                <button
                  onClick={() => runCommand(() => router.push("/docvault"))}
                  className="relative flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-2 text-sm outline-none hover:bg-muted hover:text-foreground"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>Go to DocVault Library</span>
                </button>
                <button
                  onClick={() => runCommand(() => router.push("/digiscan"))}
                  className="relative flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-2 text-sm outline-none hover:bg-muted hover:text-foreground"
                >
                  <ScanLine className="mr-2 h-4 w-4" />
                  <span>Go to DigiScan Pipeline</span>
                </button>
                <button
                  onClick={() => runCommand(() => router.push("/admin/users"))}
                  className="relative flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-2 text-sm outline-none hover:bg-muted hover:text-foreground"
                >
                  <Users className="mr-2 h-4 w-4" />
                  <span>Manage Users</span>
                </button>
                <button
                  onClick={() => runCommand(() => router.push("/admin/audit"))}
                  className="relative flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-2 text-sm outline-none hover:bg-muted hover:text-foreground"
                >
                  <Activity className="mr-2 h-4 w-4" />
                  <span>View Audit Logs</span>
                </button>
              </div>
            </div>

            <div>
               <h4 className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">Recent Documents</h4>
               <div className="p-4 text-center text-sm text-muted-foreground/60">
                 Type to search index.
               </div>
            </div>

          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
