import { useAuthStore } from '@/store/authStore';
import { ROLE_PERMISSIONS, Permission, Role, User } from '@/types/auth.types';

export const useAuth = () => {
  const { user, token, isAuthenticated, login, logout } = useAuthStore();

  const can = (permission: Permission): boolean => {
    if (!user) return false;
    return ROLE_PERMISSIONS[user.role].includes(permission);
  };

  const hasRole = (roleOrRoles: Role | Role[]): boolean => {
    if (!user) return false;
    if (Array.isArray(roleOrRoles)) {
      return roleOrRoles.includes(user.role);
    }
    return user.role === roleOrRoles;
  };

  return {
    user,
    role: user?.role,
    token,
    isAuthenticated,
    login,
    logout,
    can,
    hasRole,
  };
};
