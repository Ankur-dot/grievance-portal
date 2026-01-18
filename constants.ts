
import { GrievanceCategory, PriorityLevel, GrievanceStatus, Grievance } from './types';

export const CATEGORY_COLORS: Record<GrievanceCategory, string> = {
  [GrievanceCategory.ACADEMICS]: 'bg-blue-100 text-blue-800',
  [GrievanceCategory.HOSTEL]: 'bg-orange-100 text-orange-800',
  [GrievanceCategory.INFRASTRUCTURE]: 'bg-purple-100 text-purple-800',
  [GrievanceCategory.FINANCE]: 'bg-green-100 text-green-800',
  [GrievanceCategory.ADMINISTRATION]: 'bg-indigo-100 text-indigo-800',
  [GrievanceCategory.OTHERS]: 'bg-gray-100 text-gray-800',
};

export const PRIORITY_COLORS: Record<PriorityLevel, string> = {
  [PriorityLevel.LOW]: 'bg-green-100 text-green-800 border-green-200',
  [PriorityLevel.MEDIUM]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  [PriorityLevel.HIGH]: 'bg-red-100 text-red-800 border-red-200',
};

export const STATUS_COLORS: Record<GrievanceStatus, string> = {
  [GrievanceStatus.PENDING]: 'bg-gray-200 text-gray-700',
  [GrievanceStatus.UNDER_REVIEW]: 'bg-blue-200 text-blue-700',
  [GrievanceStatus.RESOLVED]: 'bg-emerald-200 text-emerald-700',
};

export const INITIAL_GRIEVANCES: Grievance[] = [
  {
    id: 'GR-101',
    title: 'WIFI Not Working in Block C',
    description: 'The WIFI signal in Block C Hostel is extremely weak and disconnects frequently, making it impossible to attend online lectures.',
    category: GrievanceCategory.HOSTEL,
    priority: PriorityLevel.HIGH,
    status: GrievanceStatus.PENDING,
    createdAt: new Date().toISOString(),
    studentName: 'Alex Johnson',
    studentId: 'STU001',
    updates: []
  },
  {
    id: 'GR-102',
    title: 'Laboratory Equipment Issues',
    description: 'The microscopes in the Bio-lab are outdated and several are missing lens components.',
    category: GrievanceCategory.ACADEMICS,
    priority: PriorityLevel.MEDIUM,
    status: GrievanceStatus.UNDER_REVIEW,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    studentName: 'Sarah Smith',
    studentId: 'STU002',
    updates: [
      {
        id: 'U1',
        timestamp: new Date().toISOString(),
        message: 'Maintenance team notified.',
        status: GrievanceStatus.UNDER_REVIEW
      }
    ]
  },
  {
    id: 'GR-103',
    title: 'Incorrect Semester Fee Calculation',
    description: 'My portal shows an extra 5000 units charge labeled as "Library Penalty" but I have returned all books on time.',
    category: GrievanceCategory.FINANCE,
    priority: PriorityLevel.LOW,
    status: GrievanceStatus.RESOLVED,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    studentName: 'Michael Brown',
    studentId: 'STU003',
    updates: [
      {
        id: 'U2',
        timestamp: new Date().toISOString(),
        message: 'Fee rectified after manual verification.',
        status: GrievanceStatus.RESOLVED
      }
    ]
  }
];
