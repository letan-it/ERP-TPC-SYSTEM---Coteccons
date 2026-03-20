import type { Project, Worker, Skill, MatchingSuggestion, DashboardStats, ProgressReport, WorkforceReport, Notification, User } from '@/types';

export const currentUser: User = {
  id: '1',
  name: 'Nguyễn Văn A',
  email: 'nguyenvana@coteccons.vn',
  role: 'admin',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
};

export const dashboardStats: DashboardStats = {
  totalProjects: 24,
  activeProjects: 18,
  totalWorkers: 342,
  availableWorkers: 56,
  completionRate: 87,
  delayedProjects: 3
};

export const projects: Project[] = [
  {
    id: 'p1',
    name: 'Căn hộ cao cấp Sunrise City',
    location: 'Quận 7, TP.HCM',
    progress: 78,
    status: 'active',
    startDate: '2025-06-01',
    endDate: '2026-12-31',
    budget: 45000000000,
    workers: 45,
    manager: 'Trần Văn B'
  },
  {
    id: 'p2',
    name: 'Tòa nhà văn phòng TechHub',
    location: 'Quận 1, TP.HCM',
    progress: 92,
    status: 'active',
    startDate: '2025-03-15',
    endDate: '2026-06-30',
    budget: 28000000000,
    workers: 32,
    manager: 'Lê Thị C'
  },
  {
    id: 'p3',
    name: 'Khu công nghiệp Bình Dương',
    location: 'Bình Dương',
    progress: 45,
    status: 'delayed',
    startDate: '2025-08-01',
    endDate: '2027-02-28',
    budget: 120000000000,
    workers: 89,
    manager: 'Phạm Văn D'
  },
  {
    id: 'p4',
    name: 'Trung tâm thương mại Mega Mall',
    location: 'Quận 2, TP.HCM',
    progress: 100,
    status: 'completed',
    startDate: '2024-01-15',
    endDate: '2026-03-15',
    budget: 65000000000,
    workers: 0,
    manager: 'Hoàng Thị E'
  },
  {
    id: 'p5',
    name: 'Biệt thự ven sông Saigon',
    location: 'Quận 9, TP.HCM',
    progress: 35,
    status: 'active',
    startDate: '2025-10-01',
    endDate: '2026-09-30',
    budget: 18000000000,
    workers: 28,
    manager: 'Ngô Văn F'
  },
  {
    id: 'p6',
    name: 'Nhà máy sản xuất ABC',
    location: 'Long An',
    progress: 0,
    status: 'pending',
    startDate: '2026-04-01',
    endDate: '2027-10-31',
    budget: 85000000000,
    workers: 0,
    manager: 'Vũ Thị G'
  }
];

export const workers: Worker[] = [
  {
    id: 'w1',
    name: 'Nguyễn Văn Thợ',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=worker1',
    skill: 'Thợ hàn',
    experience: 8,
    rating: 4.5,
    status: 'available',
    location: 'Quận 7, TP.HCM',
    phone: '0901234567',
    certificates: ['Chứng chỉ hàn AWS', 'An toàn lao động'],
    workHistory: [
      { projectId: 'p4', projectName: 'Trung tâm thương mại Mega Mall', startDate: '2024-01', endDate: '2024-12', rating: 4.5 },
      { projectId: 'p2', projectName: 'Tòa nhà văn phòng TechHub', startDate: '2025-01', endDate: '2025-06', rating: 4.7 }
    ]
  },
  {
    id: 'w2',
    name: 'Trần Văn Cường',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=worker2',
    skill: 'Thợ điện',
    experience: 5,
    rating: 4.2,
    status: 'busy',
    currentProject: 'Căn hộ cao cấp Sunrise City',
    location: 'Quận 7, TP.HCM',
    phone: '0902345678',
    certificates: ['Chứng chỉ điện công nghiệp', 'An toàn điện'],
    workHistory: [
      { projectId: 'p1', projectName: 'Căn hộ cao cấp Sunrise City', startDate: '2025-06', endDate: 'Hiện tại', rating: 4.2 }
    ]
  },
  {
    id: 'w3',
    name: 'Lê Văn Hùng',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=worker3',
    skill: 'Thợ xây',
    experience: 12,
    rating: 4.8,
    status: 'available',
    location: 'Bình Dương',
    phone: '0903456789',
    certificates: ['Chứng chỉ xây dựng', 'Quản đốc công trình'],
    workHistory: [
      { projectId: 'p3', projectName: 'Khu công nghiệp Bình Dương', startDate: '2025-08', endDate: '2026-01', rating: 4.8 },
      { projectId: 'p4', projectName: 'Trung tâm thương mại Mega Mall', startDate: '2024-03', endDate: '2024-10', rating: 4.7 }
    ]
  },
  {
    id: 'w4',
    name: 'Phạm Văn Dũng',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=worker4',
    skill: 'Thợ hàn',
    experience: 6,
    rating: 4.0,
    status: 'busy',
    currentProject: 'Khu công nghiệp Bình Dương',
    location: 'Bình Dương',
    phone: '0904567890',
    certificates: ['Chứng chỉ hàn'],
    workHistory: [
      { projectId: 'p3', projectName: 'Khu công nghiệp Bình Dương', startDate: '2025-08', endDate: 'Hiện tại', rating: 4.0 }
    ]
  },
  {
    id: 'w5',
    name: 'Hoàng Văn Minh',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=worker5',
    skill: 'Thợ điện',
    experience: 3,
    rating: 3.8,
    status: 'available',
    location: 'Quận 2, TP.HCM',
    phone: '0905678901',
    certificates: ['Chứng chỉ điện dân dụng'],
    workHistory: [
      { projectId: 'p2', projectName: 'Tòa nhà văn phòng TechHub', startDate: '2025-03', endDate: '2025-12', rating: 3.8 }
    ]
  },
  {
    id: 'w6',
    name: 'Vũ Văn Tùng',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=worker6',
    skill: 'Thợ xây',
    experience: 10,
    rating: 4.6,
    status: 'busy',
    currentProject: 'Biệt thự ven sông Saigon',
    location: 'Quận 9, TP.HCM',
    phone: '0906789012',
    certificates: ['Chứng chỉ xây dựng'],
    workHistory: [
      { projectId: 'p5', projectName: 'Biệt thự ven sông Saigon', startDate: '2025-10', endDate: 'Hiện tại', rating: 4.6 }
    ]
  },
  {
    id: 'w7',
    name: 'Ngô Văn Hải',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=worker7',
    skill: 'Thợ sơn',
    experience: 7,
    rating: 4.3,
    status: 'available',
    location: 'Quận 7, TP.HCM',
    phone: '0907890123',
    certificates: ['Chứng chỉ sơn chuyên nghiệp'],
    workHistory: [
      { projectId: 'p1', projectName: 'Căn hộ cao cấp Sunrise City', startDate: '2025-08', endDate: '2026-01', rating: 4.3 }
    ]
  },
  {
    id: 'w8',
    name: 'Đỗ Văn Phúc',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=worker8',
    skill: 'Thợ ống nước',
    experience: 9,
    rating: 4.4,
    status: 'available',
    location: 'Quận 1, TP.HCM',
    phone: '0908901234',
    certificates: ['Chứng chỉ cấp thoát nước'],
    workHistory: [
      { projectId: 'p2', projectName: 'Tòa nhà văn phòng TechHub', startDate: '2025-05', endDate: '2025-11', rating: 4.4 }
    ]
  }
];

export const skills: Skill[] = [
  { id: 's1', name: 'Thợ hàn', category: 'Kỹ thuật', workerCount: 45, avgRating: 4.2 },
  { id: 's2', name: 'Thợ điện', category: 'Kỹ thuật', workerCount: 62, avgRating: 4.1 },
  { id: 's3', name: 'Thợ xây', category: 'Xây dựng', workerCount: 128, avgRating: 4.3 },
  { id: 's4', name: 'Thợ sơn', category: 'Hoàn thiện', workerCount: 38, avgRating: 4.0 },
  { id: 's5', name: 'Thợ ống nước', category: 'Kỹ thuật', workerCount: 29, avgRating: 4.2 },
  { id: 's6', name: 'Thợ mộc', category: 'Hoàn thiện', workerCount: 25, avgRating: 4.1 },
  { id: 's7', name: 'Vận hành máy', category: 'Vận hành', workerCount: 15, avgRating: 4.5 }
];

export const matchingSuggestions: MatchingSuggestion[] = [
  {
    id: 'm1',
    workerId: 'w1',
    workerName: 'Nguyễn Văn Thợ',
    workerSkill: 'Thợ hàn',
    projectId: 'p3',
    projectName: 'Khu công nghiệp Bình Dương',
    projectLocation: 'Bình Dương',
    distance: 15,
    matchScore: 95,
    reason: 'Kỹ năng phù hợp, công trình đang thiếu thợ hàn'
  },
  {
    id: 'm2',
    workerId: 'w3',
    workerName: 'Lê Văn Hùng',
    workerSkill: 'Thợ xây',
    projectId: 'p1',
    projectName: 'Căn hộ cao cấp Sunrise City',
    projectLocation: 'Quận 7, TP.HCM',
    distance: 8,
    matchScore: 92,
    reason: 'Kinh nghiệm 12 năm, đánh giá cao'
  },
  {
    id: 'm3',
    workerId: 'w5',
    workerName: 'Hoàng Văn Minh',
    workerSkill: 'Thợ điện',
    projectId: 'p5',
    projectName: 'Biệt thự ven sông Saigon',
    projectLocation: 'Quận 9, TP.HCM',
    distance: 12,
    matchScore: 88,
    reason: 'Gần công trình, cần thợ điện gấp'
  },
  {
    id: 'm4',
    workerId: 'w7',
    workerName: 'Ngô Văn Hải',
    workerSkill: 'Thợ sơn',
    projectId: 'p2',
    projectName: 'Tòa nhà văn phòng TechHub',
    projectLocation: 'Quận 1, TP.HCM',
    distance: 6,
    matchScore: 85,
    reason: 'Công trình sắp vào giai đoạn hoàn thiện'
  },
  {
    id: 'm5',
    workerId: 'w8',
    workerName: 'Đỗ Văn Phúc',
    workerSkill: 'Thợ ống nước',
    projectId: 'p1',
    projectName: 'Căn hộ cao cấp Sunrise City',
    projectLocation: 'Quận 7, TP.HCM',
    distance: 5,
    matchScore: 90,
    reason: 'Cần thợ ống nước cho giai đoạn MEP'
  }
];

export const progressReports: ProgressReport[] = [
  { projectId: 'p1', projectName: 'Căn hộ cao cấp Sunrise City', plannedProgress: 80, actualProgress: 78, variance: -2, lastUpdated: '2026-03-19' },
  { projectId: 'p2', projectName: 'Tòa nhà văn phòng TechHub', plannedProgress: 90, actualProgress: 92, variance: 2, lastUpdated: '2026-03-20' },
  { projectId: 'p3', projectName: 'Khu công nghiệp Bình Dương', plannedProgress: 55, actualProgress: 45, variance: -10, lastUpdated: '2026-03-18' },
  { projectId: 'p5', projectName: 'Biệt thự ven sông Saigon', plannedProgress: 40, actualProgress: 35, variance: -5, lastUpdated: '2026-03-19' }
];

export const workforceReports: WorkforceReport[] = [
  { skillId: 's1', skillName: 'Thợ hàn', totalWorkers: 45, availableWorkers: 8, avgRating: 4.2, demandTrend: 'up' },
  { skillId: 's2', skillName: 'Thợ điện', totalWorkers: 62, availableWorkers: 12, avgRating: 4.1, demandTrend: 'stable' },
  { skillId: 's3', skillName: 'Thợ xây', totalWorkers: 128, availableWorkers: 18, avgRating: 4.3, demandTrend: 'up' },
  { skillId: 's4', skillName: 'Thợ sơn', totalWorkers: 38, availableWorkers: 6, avgRating: 4.0, demandTrend: 'down' },
  { skillId: 's5', skillName: 'Thợ ống nước', totalWorkers: 29, availableWorkers: 5, avgRating: 4.2, demandTrend: 'stable' }
];

export const notifications: Notification[] = [
  { id: 'n1', title: 'Cảnh báo delay', message: 'Dự án Khu công nghiệp Bình Dương chậm 10% so với kế hoạch', type: 'warning', timestamp: '2026-03-18 09:30', read: false },
  { id: 'n2', title: 'Thợ mới sẵn sàng', message: 'Có 5 thợ hàn vừa cập nhật trạng thái rảnh', type: 'info', timestamp: '2026-03-19 14:15', read: false },
  { id: 'n3', title: 'Dự án hoàn thành', message: 'Trung tâm thương mại Mega Mall đã hoàn thành', type: 'success', timestamp: '2026-03-15 16:00', read: true },
  { id: 'n4', title: 'Cần bổ sung nhân lực', message: 'Dự án Căn hộ Sunrise City cần thêm 3 thợ điện', type: 'warning', timestamp: '2026-03-19 10:00', read: false },
  { id: 'n5', title: 'Matching thành công', message: 'Đã ghép nối thành công Lê Văn Hùng với dự án mới', type: 'success', timestamp: '2026-03-20 08:30', read: true }
];

// Chart data
export const projectProgressData = [
  { name: 'T1', planned: 10, actual: 8 },
  { name: 'T2', planned: 25, actual: 22 },
  { name: 'T3', planned: 40, actual: 38 },
  { name: 'T4', planned: 55, actual: 52 },
  { name: 'T5', planned: 70, actual: 65 },
  { name: 'T6', planned: 80, actual: 78 },
  { name: 'T7', planned: 90, actual: null },
  { name: 'T8', planned: 100, actual: null }
];

export const workforceDistributionData = [
  { name: 'Thợ xây', value: 128, color: '#3b82f6' },
  { name: 'Thợ điện', value: 62, color: '#10b981' },
  { name: 'Thợ hàn', value: 45, color: '#f59e0b' },
  { name: 'Thợ sơn', value: 38, color: '#ef4444' },
  { name: 'Thợ ống nước', value: 29, color: '#8b5cf6' },
  { name: 'Khác', value: 40, color: '#6b7280' }
];

export const monthlyStatsData = [
  { month: 'T9', projects: 15, workers: 280 },
  { month: 'T10', projects: 17, workers: 295 },
  { month: 'T11', projects: 19, workers: 310 },
  { month: 'T12', projects: 21, workers: 325 },
  { month: 'T1', projects: 20, workers: 330 },
  { month: 'T2', projects: 22, workers: 338 },
  { month: 'T3', projects: 24, workers: 342 }
];

export const skillRatingData = [
  { skill: 'Thợ hàn', rating: 4.2, target: 4.5 },
  { skill: 'Thợ điện', rating: 4.1, target: 4.3 },
  { skill: 'Thợ xây', rating: 4.3, target: 4.4 },
  { skill: 'Thợ sơn', rating: 4.0, target: 4.2 },
  { skill: 'Thợ ống nước', rating: 4.2, target: 4.4 }
];
