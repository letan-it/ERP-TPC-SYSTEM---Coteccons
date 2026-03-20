import { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Users, 
  Calendar, 
  TrendingUp,
  MoreVertical,
  Plus,
  Search,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { projects } from '@/data/mockData';
import type { Project } from '@/types';
import { cn } from '@/lib/utils';

const statusConfig = {
  active: { label: 'Đang thi công', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  completed: { label: 'Hoàn thành', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  delayed: { label: 'Chậm tiến độ', color: 'bg-red-100 text-red-700 border-red-200' },
  pending: { label: 'Chờ khởi công', color: 'bg-amber-100 text-amber-700 border-amber-200' }
};

function ProjectCard({ project }: { project: Project }) {
  const status = statusConfig[project.status];

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <Badge variant="outline" className={cn("mb-2", status.color)}>
              {status.label}
            </Badge>
            <h3 className="font-semibold text-slate-800 text-lg">{project.name}</h3>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreVertical className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Location */}
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <MapPin className="w-4 h-4" />
          <span>{project.location}</span>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Tiến độ</span>
            <span className="font-medium text-slate-700">{project.progress}%</span>
          </div>
          <Progress 
            value={project.progress} 
            className={cn(
              "h-2",
              project.status === 'delayed' && "bg-red-100",
              project.status === 'completed' && "bg-emerald-100"
            )}
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 pt-2">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-slate-400 mb-1">
              <Users className="w-4 h-4" />
            </div>
            <p className="text-lg font-semibold text-slate-700">{project.workers}</p>
            <p className="text-xs text-slate-400">Nhân sự</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-slate-400 mb-1">
              <Calendar className="w-4 h-4" />
            </div>
            <p className="text-sm font-medium text-slate-700">{project.endDate}</p>
            <p className="text-xs text-slate-400">Kết thúc</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-slate-400 mb-1">
              <TrendingUp className="w-4 h-4" />
            </div>
            <p className="text-sm font-medium text-slate-700">
              {(project.budget / 1000000000).toFixed(1)}T
            </p>
            <p className="text-xs text-slate-400">Ngân sách</p>
          </div>
        </div>

        {/* Manager */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-white">
              {project.manager.split(' ').pop()?.charAt(0)}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700">{project.manager}</p>
            <p className="text-xs text-slate-400">Quản lý dự án</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function Projects() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || project.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const activeCount = projects.filter(p => p.status === 'active').length;
  const completedCount = projects.filter(p => p.status === 'completed').length;
  const delayedCount = projects.filter(p => p.status === 'delayed').length;
  const pendingCount = projects.filter(p => p.status === 'pending').length;

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Tìm kiếm công trình..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Thêm công trình
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-5 w-full max-w-2xl">
          <TabsTrigger value="all">
            Tất cả ({projects.length})
          </TabsTrigger>
          <TabsTrigger value="active">
            Đang thi công ({activeCount})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Hoàn thành ({completedCount})
          </TabsTrigger>
          <TabsTrigger value="delayed">
            Chậm ({delayedCount})
          </TabsTrigger>
          <TabsTrigger value="pending">
            Chờ ({pendingCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Building2 className="w-16 h-16 mx-auto text-slate-300 mb-4" />
              <h3 className="text-lg font-medium text-slate-600">Không tìm thấy công trình</h3>
              <p className="text-slate-400">Thử tìm kiếm với từ khóa khác</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
