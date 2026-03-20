import { useState } from 'react';
import { 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  XCircle,
  Clock,
  Check,
  Trash2
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { notifications } from '@/data/mockData';
import { cn } from '@/lib/utils';

const typeConfig = {
  info: { icon: Info, color: 'text-blue-500 bg-blue-50 border-blue-100' },
  warning: { icon: AlertTriangle, color: 'text-amber-500 bg-amber-50 border-amber-100' },
  success: { icon: CheckCircle2, color: 'text-emerald-500 bg-emerald-50 border-emerald-100' },
  error: { icon: XCircle, color: 'text-red-500 bg-red-50 border-red-100' }
};

function NotificationItem({ 
  notification, 
  onMarkAsRead,
  onDelete
}: { 
  notification: typeof notifications[0]; 
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const config = typeConfig[notification.type];
  const Icon = config.icon;

  return (
    <div className={cn(
      "flex items-start gap-4 p-4 rounded-lg border transition-all",
      notification.read ? 'bg-slate-50 border-slate-100' : config.color
    )}>
      <div className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
        notification.read ? 'bg-slate-200' : 'bg-white/50'
      )}>
        <Icon className={cn("w-5 h-5", notification.read && "text-slate-500")} />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className={cn(
              "font-medium",
              notification.read ? "text-slate-600" : "text-slate-800"
            )}>
              {notification.title}
            </h4>
            <p className={cn(
              "text-sm mt-1",
              notification.read ? "text-slate-400" : "text-slate-600"
            )}>
              {notification.message}
            </p>
          </div>
          {!notification.read && (
            <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2" />
          )}
        </div>
        
        <div className="flex items-center gap-4 mt-3">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {notification.timestamp}
          </span>
          
          <div className="flex items-center gap-2">
            {!notification.read && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-7 text-xs"
                onClick={() => onMarkAsRead(notification.id)}
              >
                <Check className="w-3 h-3 mr-1" />
                Đánh dấu đã đọc
              </Button>
            )}
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-7 text-xs text-red-500 hover:text-red-600 hover:bg-red-50"
              onClick={() => onDelete(notification.id)}
            >
              <Trash2 className="w-3 h-3 mr-1" />
              Xóa
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Notifications() {
  const [notifs, setNotifs] = useState(notifications);
  const [activeTab, setActiveTab] = useState('all');

  const handleMarkAsRead = (id: string) => {
    setNotifs(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const handleDelete = (id: string) => {
    setNotifs(prev => prev.filter(n => n.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  };

  const filteredNotifs = notifs.filter(n => {
    if (activeTab === 'all') return true;
    if (activeTab === 'unread') return !n.read;
    return n.type === activeTab;
  });

  const unreadCount = notifs.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">Thông Báo</h2>
          <p className="text-sm text-slate-500">
            Bạn có {unreadCount} thông báo chưa đọc
          </p>
        </div>
        <Button 
          variant="outline" 
          onClick={handleMarkAllAsRead}
          disabled={unreadCount === 0}
        >
          <Check className="w-4 h-4 mr-2" />
          Đánh dấu tất cả đã đọc
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-6 w-full max-w-2xl">
          <TabsTrigger value="all">
            Tất cả ({notifs.length})
          </TabsTrigger>
          <TabsTrigger value="unread">
            Chưa đọc ({unreadCount})
          </TabsTrigger>
          <TabsTrigger value="warning">
            Cảnh báo
          </TabsTrigger>
          <TabsTrigger value="success">
            Thành công
          </TabsTrigger>
          <TabsTrigger value="info">
            Thông tin
          </TabsTrigger>
          <TabsTrigger value="error">
            Lỗi
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <Card>
            <CardContent className="p-6">
              {filteredNotifs.length > 0 ? (
                <div className="space-y-4">
                  {filteredNotifs.map((notification) => (
                    <NotificationItem 
                      key={notification.id} 
                      notification={notification}
                      onMarkAsRead={handleMarkAsRead}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Bell className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                  <h3 className="text-lg font-medium text-slate-600">Không có thông báo</h3>
                  <p className="text-slate-400">Bạn sẽ nhận được thông báo khi có cập nhật mới</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
