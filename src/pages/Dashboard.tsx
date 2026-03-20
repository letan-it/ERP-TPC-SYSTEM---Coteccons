import { 
  Building2, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { dashboardStats, projects, notifications, projectProgressData, workforceDistributionData, monthlyStatsData } from '@/data/mockData';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';

export function Dashboard() {
  const activeProjects = projects.filter(p => p.status === 'active');
  const delayedProjects = projects.filter(p => p.status === 'delayed');
  const recentNotifications = notifications.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Tổng công trình"
          value={dashboardStats.totalProjects}
          subtitle={`${dashboardStats.activeProjects} đang thi công`}
          trend="up"
          trendValue="+12% so với tháng trước"
          icon={Building2}
          color="blue"
        />
        <StatsCard
          title="Tổng nhân sự"
          value={dashboardStats.totalWorkers}
          subtitle={`${dashboardStats.availableWorkers} đang rảnh`}
          trend="up"
          trendValue="+5% so với tháng trước"
          icon={Users}
          color="green"
        />
        <StatsCard
          title="Tỷ lệ hoàn thành"
          value={`${dashboardStats.completionRate}%`}
          subtitle="Trung bình các dự án"
          trend="up"
          trendValue="+3% so với kế hoạch"
          icon={TrendingUp}
          color="purple"
        />
        <StatsCard
          title="Dự án chậm tiến độ"
          value={dashboardStats.delayedProjects}
          subtitle="Cần can thiệp ngay"
          trend="down"
          trendValue="-2 so với tuần trước"
          icon={AlertTriangle}
          color="red"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Progress Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Tiến Độ Dự Án</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={projectProgressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }} 
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="planned" 
                    name="Kế hoạch" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    dot={{ fill: '#3b82f6' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    name="Thực tế" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    dot={{ fill: '#10b981' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Workforce Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Phân Bổ Nhân Sự</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={workforceDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {workforceDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Stats & Active Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Stats */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Thống Kê Theo Tháng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyStatsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="projects" name="Dự án" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="workers" name="Nhân sự" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Active Projects List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Dự Án Đang Thi Công</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeProjects.slice(0, 4).map((project) => (
              <div key={project.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700 truncate flex-1">
                    {project.name}
                  </span>
                  <Badge 
                    variant={project.progress >= 80 ? 'default' : 'secondary'}
                    className="text-xs ml-2"
                  >
                    {project.progress}%
                  </Badge>
                </div>
                <Progress value={project.progress} className="h-2" />
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {project.workers} ngườI
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {project.endDate}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Notifications & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Thông Báo Gần Đây</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentNotifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`flex items-start gap-3 p-3 rounded-lg ${
                  notification.read ? 'bg-slate-50' : 'bg-blue-50'
                }`}
              >
                <div className={`mt-0.5 ${
                  notification.type === 'warning' ? 'text-amber-500' :
                  notification.type === 'success' ? 'text-emerald-500' :
                  notification.type === 'error' ? 'text-red-500' :
                  'text-blue-500'
                }`}>
                  {notification.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : notification.type === 'warning' ? (
                    <AlertTriangle className="w-5 h-5" />
                  ) : (
                    <Clock className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800">
                    {notification.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {notification.message}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {notification.timestamp}
                  </p>
                </div>
                {!notification.read && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Delayed Projects Alert */}
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-red-700 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Cảnh Báo Delay
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {delayedProjects.map((project) => (
              <div key={project.id} className="bg-white p-4 rounded-lg border border-red-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-slate-800">{project.name}</span>
                  <Badge variant="destructive" className="text-xs">
                    Chậm tiến độ
                  </Badge>
                </div>
                <Progress value={project.progress} className="h-2 mb-2" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">
                    Tiến độ: {project.progress}%
                  </span>
                  <span className="text-red-600 font-medium">
                    Cần can thiệp
                  </span>
                </div>
              </div>
            ))}
            {delayedProjects.length === 0 && (
              <div className="text-center py-6 text-slate-500">
                <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-500 mb-2" />
                <p>Không có dự án nào bị delay</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
