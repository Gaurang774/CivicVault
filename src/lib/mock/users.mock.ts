import { Role, User } from '@/types/auth.types';

export const MOCK_USERS: User[] = [
  {
    id: 'usr_admin1',
    name: 'Sarah Chen (Admin)',
    email: 'admin@civicvault.gov',
    role: Role.ADMIN,
    avatarUrl: 'https://i.pravatar.cc/150?u=admin',
  },
  {
    id: 'usr_operator1',
    name: 'Michael Rodriguez (Operator)',
    email: 'operator@civicvault.gov',
    role: Role.OPERATOR,
    avatarUrl: 'https://i.pravatar.cc/150?u=operator',
  },
  {
    id: 'usr_viewer1',
    name: 'Emily Wong (Viewer)',
    email: 'viewer@civicvault.gov',
    role: Role.VIEWER,
    avatarUrl: 'https://i.pravatar.cc/150?u=viewer',
  },
];
