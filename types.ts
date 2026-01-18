
export enum GrievanceCategory {
  ACADEMICS = 'Academics',
  HOSTEL = 'Hostel',
  INFRASTRUCTURE = 'Infrastructure',
  FINANCE = 'Finance',
  ADMINISTRATION = 'Administration',
  OTHERS = 'Others'
}

export enum PriorityLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export enum GrievanceStatus {
  PENDING = 'Pending',
  UNDER_REVIEW = 'Under Review',
  RESOLVED = 'Resolved'
}

export interface Grievance {
  id: string;
  title: string;
  description: string;
  category: GrievanceCategory;
  priority: PriorityLevel;
  status: GrievanceStatus;
  createdAt: string;
  studentName: string;
  studentId: string;
  updates: GrievanceUpdate[];
}

export interface GrievanceUpdate {
  id: string;
  timestamp: string;
  message: string;
  status: GrievanceStatus;
}

export interface ClassificationResult {
  category: GrievanceCategory;
  priority: PriorityLevel;
  sentiment: string;
  reasoning: string;
}

export type UserRole = 'STUDENT' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

export interface MLMetric {
  algorithm: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
}
