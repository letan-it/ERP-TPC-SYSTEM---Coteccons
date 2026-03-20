import { useState } from 'react';
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe,
  Save
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    delayAlerts: true,
    matchingAlerts: true,
    weeklyReport: true
  });

  return (
    <div className="space-y-6">
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid grid-cols-4 w-full max-w-lg">
          <TabsTrigger value="profile" className="gap-2">
            <User className="w-4 h-4" />
            Hồ sơ
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="w-4 h-4" />
            Thông báo
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="w-4 h-4" />
            Bảo mật
          </TabsTrigger>
          <TabsTrigger value="appearance" className="gap-2">
            <Palette className="w-4 h-4" />
            Giao diện
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Thông tin cá nhân</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar className="w-20 h-20">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" />
                  <AvatarFallback>NV</AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" className="mb-2">Thay đổi ảnh</Button>
                  <p className="text-sm text-slate-500">JPG, PNG hoặc GIF. Tối đa 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Họ và tên</Label>
                  <Input defaultValue="Nguyễn Văn A" />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input defaultValue="nguyenvana@coteccons.vn" type="email" />
                </div>
                <div className="space-y-2">
                  <Label>Số điện thoại</Label>
                  <Input defaultValue="0901234567" />
                </div>
                <div className="space-y-2">
                  <Label>Chức vụ</Label>
                  <Input defaultValue="Quản trị viên" disabled />
                </div>
              </div>

              <Button className="gap-2">
                <Save className="w-4 h-4" />
                Lưu thay đổi
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Cài đặt thông báo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium text-slate-700">Kênh thông báo</h4>
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div>
                    <p className="font-medium text-slate-700">Email</p>
                    <p className="text-sm text-slate-500">Nhận thông báo qua email</p>
                  </div>
                  <Switch 
                    checked={notifications.email} 
                    onCheckedChange={(v) => setNotifications({...notifications, email: v})}
                  />
                </div>
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div>
                    <p className="font-medium text-slate-700">Push notification</p>
                    <p className="text-sm text-slate-500">Thông báo trên trình duyệt</p>
                  </div>
                  <Switch 
                    checked={notifications.push} 
                    onCheckedChange={(v) => setNotifications({...notifications, push: v})}
                  />
                </div>
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div>
                    <p className="font-medium text-slate-700">SMS</p>
                    <p className="text-sm text-slate-500">Nhận tin nhắn SMS</p>
                  </div>
                  <Switch 
                    checked={notifications.sms} 
                    onCheckedChange={(v) => setNotifications({...notifications, sms: v})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-slate-700">Loại thông báo</h4>
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div>
                    <p className="font-medium text-slate-700">Cảnh báo delay</p>
                    <p className="text-sm text-slate-500">Thông báo khi dự án chậm tiến độ</p>
                  </div>
                  <Switch 
                    checked={notifications.delayAlerts} 
                    onCheckedChange={(v) => setNotifications({...notifications, delayAlerts: v})}
                  />
                </div>
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div>
                    <p className="font-medium text-slate-700">Đề xuất matching</p>
                    <p className="text-sm text-slate-500">Thông báo khi có đề xuất ghép nối mới</p>
                  </div>
                  <Switch 
                    checked={notifications.matchingAlerts} 
                    onCheckedChange={(v) => setNotifications({...notifications, matchingAlerts: v})}
                  />
                </div>
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div>
                    <p className="font-medium text-slate-700">Báo cáo hàng tuần</p>
                    <p className="text-sm text-slate-500">Tổng hợp báo cáo mỗi tuần</p>
                  </div>
                  <Switch 
                    checked={notifications.weeklyReport} 
                    onCheckedChange={(v) => setNotifications({...notifications, weeklyReport: v})}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Bảo mật</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium text-slate-700">Đổi mật khẩu</h4>
                <div className="space-y-2">
                  <Label>Mật khẩu hiện tại</Label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <Label>Mật khẩu mới</Label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <Label>Xác nhận mật khẩu mới</Label>
                  <Input type="password" />
                </div>
                <Button>Đổi mật khẩu</Button>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <h4 className="font-medium text-slate-700 mb-4">Xác thực 2 yếu tố</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-700">Bật 2FA</p>
                    <p className="text-sm text-slate-500">Tăng cường bảo mật tài khoản</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Giao diện</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium text-slate-700">Ngôn ngữ</h4>
                <Select defaultValue="vi">
                  <SelectTrigger className="w-64">
                    <Globe className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vi">Tiếng Việt</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <h4 className="font-medium text-slate-700 mb-4">Chế độ hiển thị</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-700">Chế độ tối</p>
                    <p className="text-sm text-slate-500">Giao diện màu tối cho màn hình</p>
                  </div>
                  <Switch />
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <h4 className="font-medium text-slate-700 mb-4">Thanh bên</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-700">Thu gọn mặc định</p>
                    <p className="text-sm text-slate-500">Thu gọn sidebar khi khởi động</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
