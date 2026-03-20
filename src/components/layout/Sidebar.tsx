import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  Link2, 
  BarChart3, 
  Bell, 
  Settings, 
  ChevronLeft,
  ChevronRight,
  HardHat
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const menuItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/projects', icon: Building2, label: 'Công trình' },
  { path: '/workforce', icon: Users, label: 'Nhân sự' },
  { path: '/matching', icon: Link2, label: 'Smart Matching' },
  { path: '/reports', icon: BarChart3, label: 'Báo cáo' },
  { path: '/notifications', icon: Bell, label: 'Thông báo' },
  { path: '/settings', icon: Settings, label: 'Cài đặt' }
];

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-screen bg-slate-900 text-white transition-all duration-300 z-50",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <HardHat className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="font-bold text-lg whitespace-nowrap">ERP TPC</h1>
              <p className="text-xs text-slate-400 whitespace-nowrap">Coteccons</p>
            </div>
          )}
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors shadow-lg"
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4 text-white" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-white" />
        )}
      </button>

      {/* Navigation */}
      <nav className="p-2 mt-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }: { isActive: boolean }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group",
                    isActive 
                      ? "bg-blue-600 text-white" 
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  )
                }
              >
                <item.icon className={cn(
                  "w-5 h-5 flex-shrink-0",
                  !collapsed && "group-hover:scale-110 transition-transform"
                )} />
                {!collapsed && (
                  <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold">NV</span>
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium truncate">Nguyễn Văn A</p>
              <p className="text-xs text-slate-400 truncate">Quản trị viên</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
