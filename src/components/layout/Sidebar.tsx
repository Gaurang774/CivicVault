"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Shield, Home, FolderOpen, Upload, ScanLine, Clock, Users, ScrollText, ChevronLeft, ChevronRight, LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth/useAuth";
import { RoleBadge } from "./RoleBadge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Sidebar() {
  const pathname = usePathname();
  const { user, can, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  if (!user) return null;

  const routes = [
    { label: "Dashboard", icon: Home, href: "/docvault", title: true, key: "dashboard" },
    { label: "DocVault", header: true },
    { label: "Library", icon: FolderOpen, href: "/docvault" },
    { label: "Upload", icon: Upload, href: "/docvault/upload", hide: !can("upload_documents") },
    { label: "DigiScan", header: true, hide: !can("use_digiscan") },
    { label: "New Scan", icon: ScanLine, href: "/digiscan", hide: !can("use_digiscan") },
    { label: "Scan History", icon: Clock, href: "/digiscan/history", hide: !can("use_digiscan") },
    { label: "Admin", header: true, hide: !can("manage_users") },
    { label: "Users", icon: Users, href: "/admin/users", hide: !can("manage_users") },
    { label: "Audit Log", icon: ScrollText, href: "/admin/audit", hide: !can("view_audit_log") },
  ];

  return (
    <div className={cn(
      "flex flex-col h-screen border-r border-border/40 bg-background/60 backdrop-blur-xl text-foreground transition-all duration-300 relative z-20 shadow-sm",
      collapsed ? "w-[80px]" : "w-[260px]"
    )}>
      {/* Header */}
      <div className="flex items-center h-16 px-4 border-b">
        <Link href="/docvault" className="flex items-center gap-2 overflow-hidden w-full">
          <div className="min-w-8 min-h-8 w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <span className="font-bold text-lg tracking-tight whitespace-nowrap">
              Civic<span className="text-primary">Vault</span>
            </span>
          )}
        </Link>
      </div>

      <Button 
        variant="ghost" 
        size="icon" 
        className="absolute -right-4 top-5 h-8 w-8 rounded-full border shadow-sm bg-background hidden md:flex" 
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </Button>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-3 custom-scrollbar">
        <nav className="space-y-1">
          {routes.map((route, i) => {
            if (route.hide) return null;

            if (route.header) {
              return (
                <div key={`header-${i}`} className={cn(
                  "pt-4 pb-1 tracking-wider uppercase text-muted-foreground font-semibold px-2",
                  collapsed ? "text-[10px] text-center" : "text-xs"
                )}>
                  {!collapsed ? route.label : "•••"}
                </div>
              );
            }

            const active = pathname === route.href || (route.href !== "/docvault" && pathname.startsWith(route.href as string));

            const Icon = route.icon as any;

            return (
              <Link
                key={(route as any).key || route.href}
                href={route.href as string}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors relative group",
                  active 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  collapsed ? "justify-center px-0" : ""
                )}
                title={collapsed ? route.label : undefined}
              >
                {active && !collapsed && (
                   <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full" />
                )}
                {Icon && <Icon className={cn("w-5 h-5 shrink-0", active ? "text-primary" : "")} />}
                {!collapsed && <span>{route.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer User Profile */}
      <div className="border-t p-4">
        <div className={cn("flex items-center gap-3", collapsed ? "justify-center" : "")}>
          <div className="relative group/avatar cursor-pointer">
            <Avatar className="w-10 h-10 border shadow-sm">
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            {collapsed && (
               <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity" onClick={logout}>
                 <LogOut className="w-4 h-4 text-white" />
               </div>
            )}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0 overflow-hidden">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <div className="flex items-center justify-between mt-1">
                <RoleBadge role={user.role} className="scale-90 origin-left" />
                <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive" onClick={logout} title="Log out">
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
