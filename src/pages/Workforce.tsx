import { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Star,
  MapPin,
  Phone,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Briefcase
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { workers, skills } from '@/data/mockData';
import type { Worker } from '@/types';

const statusConfig = {
  available: { label: 'Đang rảnh', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  busy: { label: 'Đang làm việc', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  offline: { label: 'Offline', color: 'bg-slate-100 text-slate-700 border-slate-200' }
};

function WorkerCard({ worker }: { worker: Worker }) {
  const status = statusConfig[worker.status];

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={worker.avatar} alt={worker.name} />
              <AvatarFallback>{worker.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-slate-800">{worker.name}</h3>
              <p className="text-sm text-slate-500">{worker.skill}</p>
            </div>
          </div>
          <Badge variant="outline" className={status.color}>
            {status.label}
          </Badge>
        </div>

        {/* Info */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="w-4 h-4" />
            <span>{worker.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Phone className="w-4 h-4" />
            <span>{worker.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Calendar className="w-4 h-4" />
            <span>{worker.experience} năm kinh nghiệm</span>
          </div>
        </div>

        {/* Rating & Skills */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="font-medium text-slate-700">{worker.rating}</span>
            <span className="text-slate-400">/5</span>
          </div>
          <div className="flex gap-1">
            {worker.certificates.slice(0, 2).map((cert, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                <Award className="w-3 h-3 mr-1" />
                {cert.split(' ').pop()}
              </Badge>
            ))}
          </div>
        </div>

        {/* Current Project */}
        {worker.currentProject && (
          <div className="bg-blue-50 p-3 rounded-lg mb-4">
            <p className="text-xs text-slate-500 mb-1">Đang làm việc tại</p>
            <p className="text-sm font-medium text-blue-700 flex items-center gap-1">
              <Briefcase className="w-4 h-4" />
              {worker.currentProject}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1 text-sm">
            Xem chi tiết
          </Button>
          <Button 
            variant={worker.status === 'available' ? 'default' : 'secondary'}
            className="flex-1 text-sm"
            disabled={worker.status !== 'available'}
          >
            {worker.status === 'available' ? 'Phân công' : 'Đang bận'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function SkillCard({ skill }: { skill: typeof skills[0] }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-slate-800">{skill.name}</h4>
            <p className="text-sm text-slate-500">{skill.category}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-blue-600">{skill.workerCount}</p>
            <p className="text-xs text-slate-400">ngườI</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function Workforce() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredWorkers = workers.filter(worker => {
    const matchesSearch = worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         worker.skill.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         worker.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || worker.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const availableCount = workers.filter(w => w.status === 'available').length;
  const busyCount = workers.filter(w => w.status === 'busy').length;
  const offlineCount = workers.filter(w => w.status === 'offline').length;

  return (
    <div className="space-y-6">
      {/* Skills Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {skills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>

      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Tìm kiếm nhân sự..."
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
          Thêm nhân sự
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4 w-full max-w-xl">
          <TabsTrigger value="all">
            Tất cả ({workers.length})
          </TabsTrigger>
          <TabsTrigger value="available">
            <CheckCircle2 className="w-4 h-4 mr-1" />
            Rảnh ({availableCount})
          </TabsTrigger>
          <TabsTrigger value="busy">
            <Briefcase className="w-4 h-4 mr-1" />
            Bận ({busyCount})
          </TabsTrigger>
          <TabsTrigger value="offline">
            <Clock className="w-4 h-4 mr-1" />
            Offline ({offlineCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {filteredWorkers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredWorkers.map((worker) => (
                <WorkerCard key={worker.id} worker={worker} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Users className="w-16 h-16 mx-auto text-slate-300 mb-4" />
              <h3 className="text-lg font-medium text-slate-600">Không tìm thấy nhân sự</h3>
              <p className="text-slate-400">Thử tìm kiếm với từ khóa khác</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
