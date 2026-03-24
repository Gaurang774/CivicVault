"use client";

import { Bell, Moon, Sun, Menu } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

import { GlobalSearch } from "@/components/shared/GlobalSearch";

export function Topbar() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="h-16 border-b border-border/40 bg-background/80 backdrop-blur-md text-foreground shadow-sm px-4 flex items-center justify-between sticky top-0 z-30 w-full transition-colors">
      <div className="flex items-center gap-4 flex-1">
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
        
        {/* Global Search Component */}
        <div className="hidden sm:flex">
          <GlobalSearch />
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger className="relative inline-flex items-center justify-center h-9 w-9 rounded-md hover:bg-muted data-[state=open]:bg-muted transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive border-2 border-card" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="flex flex-col gap-1 p-2 max-h-[300px] overflow-auto">
              {/* Mock active notification */}
              <div className="p-2 rounded-md hover:bg-muted transition-colors cursor-pointer text-sm flex gap-3">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-primary shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Document verified</p>
                  <p className="text-muted-foreground text-xs mt-0.5">SHA-256 matched for &quot;City Council Minutes 2026.pdf&quot;</p>
                </div>
              </div>
              <div className="p-2 rounded-md hover:bg-muted transition-colors cursor-pointer text-sm flex gap-3 opacity-70">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-muted shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Scan Pipeline Complete</p>
                  <p className="text-muted-foreground text-xs mt-0.5">3 documents classified and queued</p>
                </div>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-primary font-medium cursor-pointer">
              View all
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme Toggle */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="h-9 w-9"
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>
    </header>
  );
}
