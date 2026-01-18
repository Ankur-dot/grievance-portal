
// Fix: Import INITIAL_GRIEVANCES from constants.ts instead of types.ts
import { Grievance, User } from '../types';
import { INITIAL_GRIEVANCES } from '../constants';

const GRIEVANCE_STORAGE_KEY = 'edu_resolve_grievances';
const USER_STORAGE_KEY = 'edu_resolve_users';

export interface StoredUser extends User {
  password?: string;
  email: string;
}

export const storageService = {
  // Grievance Methods
  getGrievances: (): Grievance[] => {
    const data = localStorage.getItem(GRIEVANCE_STORAGE_KEY);
    return data ? JSON.parse(data) : INITIAL_GRIEVANCES;
  },
  
  saveGrievance: (grievance: Grievance) => {
    const current = storageService.getGrievances();
    localStorage.setItem(GRIEVANCE_STORAGE_KEY, JSON.stringify([grievance, ...current]));
  },

  updateGrievance: (updated: Grievance) => {
    const current = storageService.getGrievances();
    const index = current.findIndex(g => g.id === updated.id);
    if (index !== -1) {
      current[index] = updated;
      localStorage.setItem(GRIEVANCE_STORAGE_KEY, JSON.stringify(current));
    }
  },

  // User Methods (Database Simulation)
  getUsers: (): StoredUser[] => {
    const data = localStorage.getItem(USER_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveUser: (user: StoredUser) => {
    const users = storageService.getUsers();
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify([...users, user]));
  },

  findUserByEmail: (email: string): StoredUser | undefined => {
    const users = storageService.getUsers();
    return users.find(u => u.email.toLowerCase() === email.toLowerCase());
  },

  clearAll: () => {
    localStorage.removeItem(GRIEVANCE_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
  }
};
