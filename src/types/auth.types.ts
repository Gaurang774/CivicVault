export enum Role {
  ADMIN = "ADMIN",
  OPERATOR = "OPERATOR",
  VIEWER = "VIEWER"
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
}

export type Permission = 
  | "view_documents"
  | "upload_documents"
  | "delete_documents"
  | "use_digiscan"
  | "manage_users"
  | "view_audit_log";

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.ADMIN]: ["view_documents", "upload_documents", "delete_documents", "use_digiscan", "manage_users", "view_audit_log"],
  [Role.OPERATOR]: ["view_documents", "upload_documents", "use_digiscan"],
  [Role.VIEWER]: ["view_documents"]
};
