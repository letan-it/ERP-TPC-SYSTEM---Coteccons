// Types for ERP TPC System

export interface Project {
  id: string;
  name: string;
  location: string;
  progress: number;
  status: 'active' | 'completed' | 'delayed' | 'pending';
  startDate: string;
  endDate: string;
  budget: number;
  workers: number;
  manager: string;
}

export interface Worker {
  id: string;
  name: string;
  avatar: string;
  skill: string;
  experience: number;
  rating: number;
  status: 'available' | 'busy' | 'offline';
  currentProject?: string;
  location: string;
  phone: string;
  certificates: string[];
  workHistory: WorkHistory[];
}

export interface WorkHistory {
  projectId: string;
  projectName: string;
  startDate: string;
  endDate: string;
  rating: number;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  workerCount: number;
  avgRating: number;
}

export interface MatchingSuggestion {
  id: string;
  workerId: string;
  workerName: string;
  workerSkill: string;
  projectId: string;
  projectName: string;
  projectLocation: string;
  distance: number;
  matchScore: number;
  reason: string;
}

export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  totalWorkers: number;
  availableWorkers: number;
  completionRate: number;
  delayedProjects: number;
}

export interface ProgressReport {
  projectId: string;
  projectName: string;
  plannedProgress: number;
  actualProgress: number;
  variance: number;
  lastUpdated: string;
}

export interface WorkforceReport {
  skillId: string;
  skillName: string;
  totalWorkers: number;
  availableWorkers: number;
  avgRating: number;
  demandTrend: 'up' | 'down' | 'stable';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: string;
  read: boolean;
}

export type UserRole = 'admin' | 'manager' | 'supervisor' | 'worker';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}
