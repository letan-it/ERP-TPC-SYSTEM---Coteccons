import { useState } from 'react';
import { 
  Link2, 
  MapPin, 
  Star, 
  Briefcase, 
  User,
  CheckCircle2,
  X,
  Zap,
  TrendingUp,
  Users,
  Building2
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { matchingSuggestions, workers, projects } from '@/data/mockData';
import type { MatchingSuggestion } from '@/types';

function MatchingCard({ 
  suggestion, 
  onAccept, 
  onReject 
}: { 
  suggestion: MatchingSuggestion; 
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
}) {
  const worker = workers.find(w => w.id === suggestion.workerId);
  const project = projects.find(p => p.id === suggestion.projectId);

  return (
    <Card className="hover:shadow-lg transition-all border-l-4 border-l-blue-500">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Avatar className="w-14 h-14">
                <AvatarImage src={worker?.avatar} alt={suggestion.workerName} />
                <AvatarFallback>{suggestion.workerName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white">
                <CheckCircle2 className="w-3 h-3 text-white" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">{suggestion.workerName}</h3>
              <p className="text-sm text-slate-500">{suggestion.workerSkill}</p>
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span className="text-xs text-slate-600">{worker?.rating}/5</span>
                <span className="text-slate-300 mx-1">•</span>
                <span className="text-xs text-slate-600">{worker?.experience} năm KN</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">{suggestion.matchScore}%</div>
            <p className="text-xs text-slate-400">Độ phù hợp</p>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex items-center justify-center my-4">
          <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full">
            <Zap className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-blue-700 font-medium">Đề xuất matching</span>
            <TrendingUp className="w-4 h-4 text-blue-500" />
          </div>
        </div>

        {/* Project Info */}
        <div className="bg-slate-50 p-4 rounded-lg mb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Building2 className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-slate-800">{suggestion.projectName}</h4>
              <div className="flex items-center gap-1 text-sm text-slate-500 mt-1">
                <MapPin className="w-3 h-3" />
                <span>{suggestion.projectLocation}</span>
              </div>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {project?.workers} ngườI
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Briefcase className="w-3 h-3" />
                  {project?.progress}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reason */}
        <div className="mb-4">
          <p className="text-xs text-slate-500 mb-1">Lý do đề xuất:</p>
          <p className="text-sm text-slate-700 bg-amber-50 p-2 rounded border border-amber-100">
            {suggestion.reason}
          </p>
        </div>

        {/* Distance */}
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4 text-emerald-500" />
          <span className="text-sm text-slate-600">
            Cách <span className="font-medium text-emerald-600">{suggestion.distance}km</span> từ vị trí hiện tại
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => onReject(suggestion.id)}
          >
            <X className="w-4 h-4 mr-1" />
            Từ chối
          </Button>
          <Button 
            className="flex-1"
            onClick={() => onAccept(suggestion.id)}
          >
            <CheckCircle2 className="w-4 h-4 mr-1" />
            Chấp nhận
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function MatchingStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Tổng đề xuất</p>
              <p className="text-2xl font-bold text-slate-800">24</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Link2 className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Đã ghép nối</p>
              <p className="text-2xl font-bold text-emerald-600">18</p>
            </div>
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Thợ đang rảnh</p>
              <p className="text-2xl font-bold text-amber-600">56</p>
            </div>
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-amber-600" />
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Công trình cần ngườI</p>
              <p className="text-2xl font-bold text-purple-600">12</p>
            </div>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function Matching() {
  const [suggestions, setSuggestions] = useState(matchingSuggestions);
  const [, setActiveTab] = useState('pending');

  const handleAccept = (id: string) => {
    setSuggestions(prev => prev.filter(s => s.id !== id));
  };

  const handleReject = (id: string) => {
    setSuggestions(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Description */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Smart Workforce Matching</h2>
              <p className="text-blue-100">Tính năng đột phá giải quyết bài toán thiếu & dư nhân sự cục bộ</p>
            </div>
          </div>
          <p className="text-sm text-blue-100 max-w-3xl">
            Hệ thống tự động phân tích và đề xuất ghép nối giữa thợ đang rảnh với công trình đang cần ngườI, 
            dựa trên kỹ năng, kinh nghiệm và vị trí địa lý để tối ưu thờI gian di chuyển.
          </p>
        </CardContent>
      </Card>

      {/* Stats */}
      <MatchingStats />

      {/* Tabs */}
      <Tabs defaultValue="pending" onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 w-full max-w-md">
          <TabsTrigger value="pending">
            Chờ xử lý ({suggestions.length})
          </TabsTrigger>
          <TabsTrigger value="accepted">
            Đã ghép nối (18)
          </TabsTrigger>
          <TabsTrigger value="rejected">
            Đã từ chối (6)
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-6">
          {suggestions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {suggestions.map((suggestion) => (
                <MatchingCard 
                  key={suggestion.id} 
                  suggestion={suggestion}
                  onAccept={handleAccept}
                  onReject={handleReject}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <CheckCircle2 className="w-16 h-16 mx-auto text-emerald-500 mb-4" />
              <h3 className="text-lg font-medium text-slate-600">Tất cả đề xuất đã được xử lý!</h3>
              <p className="text-slate-400">Không còn đề xuất matching nào đang chờ</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="accepted" className="mt-6">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-lg font-medium text-slate-600">18 ghép nối thành công</h3>
            <p className="text-slate-400">Xem chi tiết trong mục Báo cáo</p>
          </div>
        </TabsContent>

        <TabsContent value="rejected" className="mt-6">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <X className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-600">6 đề xuất đã từ chối</h3>
            <p className="text-slate-400">Các đề xuất không phù hợp đã được loại bỏ</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
