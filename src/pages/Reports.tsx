import { useState } from 'react';
import { 
  TrendingUp, 
  Star,
  Download,
  Calendar,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { progressReports, workforceReports, skillRatingData } from '@/data/mockData';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { cn } from '@/lib/utils';

function ProgressReportCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">Báo Cáo Tiến Độ Công Trình</CardTitle>
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="w-4 h-4" />
          Xuất báo cáo
        </Button>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={progressReports} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" stroke="#64748b" domain={[0, 100]} />
              <YAxis dataKey="projectName" type="category" stroke="#64748b" width={150} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }} 
              />
              <Legend />
              <Bar dataKey="plannedProgress" name="Kế hoạch" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              <Bar dataKey="actualProgress" name="Thực tế" fill="#10b981" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Summary Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-2 text-sm font-medium text-slate-500">Công trình</th>
                <th className="text-center py-2 text-sm font-medium text-slate-500">Kế hoạch</th>
                <th className="text-center py-2 text-sm font-medium text-slate-500">Thực tế</th>
                <th className="text-center py-2 text-sm font-medium text-slate-500">Chênh lệch</th>
                <th className="text-center py-2 text-sm font-medium text-slate-500">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {progressReports.map((report) => (
                <tr key={report.projectId} className="border-b border-slate-100">
                  <td className="py-3 text-sm text-slate-700">{report.projectName}</td>
                  <td className="py-3 text-center text-sm text-slate-700">{report.plannedProgress}%</td>
                  <td className="py-3 text-center text-sm text-slate-700">{report.actualProgress}%</td>
                  <td className={cn(
                    "py-3 text-center text-sm font-medium",
                    report.variance >= 0 ? "text-emerald-600" : "text-red-600"
                  )}>
                    {report.variance > 0 ? '+' : ''}{report.variance}%
                  </td>
                  <td className="py-3 text-center">
                    <Badge 
                      variant={report.variance >= 0 ? 'default' : 'destructive'}
                      className="text-xs"
                    >
                      {report.variance >= 0 ? 'Tốt' : 'Cảnh báo'}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

function WorkforceReportCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">Báo Cáo Nhân Sự</CardTitle>
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="w-4 h-4" />
          Xuất báo cáo
        </Button>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={workforceReports}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="skillName" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }} 
              />
              <Legend />
              <Bar dataKey="totalWorkers" name="Tổng số" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="availableWorkers" name="Đang rảnh" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
          {workforceReports.map((report) => (
            <div key={report.skillId} className="bg-slate-50 p-4 rounded-lg">
              <p className="text-sm font-medium text-slate-700">{report.skillName}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-2xl font-bold text-blue-600">{report.totalWorkers}</span>
                <span className="text-xs text-slate-500">
                  {report.availableWorkers} rảnh
                </span>
              </div>
              <div className="flex items-center gap-1 mt-2">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span className="text-xs text-slate-600">{report.avgRating}/5</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function SkillRatingCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Đánh Giá Năng Lực</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={skillRatingData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="skill" stroke="#64748b" />
              <PolarRadiusAxis angle={30} domain={[0, 5]} stroke="#64748b" />
              <Radar
                name="Thực tế"
                dataKey="rating"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.3}
              />
              <Radar
                name="Mục tiêu"
                dataKey="target"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.1}
              />
              <Legend />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }} 
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function PerformanceTrendCard() {
  const data = [
    { month: 'T9', efficiency: 82, quality: 88, attendance: 95 },
    { month: 'T10', efficiency: 84, quality: 87, attendance: 94 },
    { month: 'T11', efficiency: 85, quality: 89, attendance: 96 },
    { month: 'T12', efficiency: 83, quality: 90, attendance: 93 },
    { month: 'T1', efficiency: 86, quality: 88, attendance: 97 },
    { month: 'T2', efficiency: 88, quality: 91, attendance: 95 },
    { month: 'T3', efficiency: 87, quality: 92, attendance: 96 }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Xu Hướng Hiệu Suất</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" domain={[70, 100]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }} 
              />
              <Legend />
              <Line type="monotone" dataKey="efficiency" name="Hiệu suất" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="quality" name="Chất lượng" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="attendance" name="Chuyên cần" stroke="#f59e0b" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export function Reports() {
  const [period, setPeriod] = useState('month');

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-2">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-40">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Tuần này</SelectItem>
              <SelectItem value="month">Tháng này</SelectItem>
              <SelectItem value="quarter">Quý này</SelectItem>
              <SelectItem value="year">Năm nay</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1">
            <TrendingUp className="w-3 h-3" />
            +12% so với kỳ trước
          </Badge>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="progress">
        <TabsList className="grid grid-cols-4 w-full max-w-lg">
          <TabsTrigger value="progress">Tiến độ</TabsTrigger>
          <TabsTrigger value="workforce">Nhân sự</TabsTrigger>
          <TabsTrigger value="skills">Năng lực</TabsTrigger>
          <TabsTrigger value="performance">Hiệu suất</TabsTrigger>
        </TabsList>

        <TabsContent value="progress" className="mt-6">
          <ProgressReportCard />
        </TabsContent>

        <TabsContent value="workforce" className="mt-6">
          <WorkforceReportCard />
        </TabsContent>

        <TabsContent value="skills" className="mt-6">
          <SkillRatingCard />
        </TabsContent>

        <TabsContent value="performance" className="mt-6">
          <PerformanceTrendCard />
        </TabsContent>
      </Tabs>
    </div>
  );
}
