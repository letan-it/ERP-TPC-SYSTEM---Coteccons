import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  icon: React.ElementType;
  color: 'blue' | 'green' | 'amber' | 'red' | 'purple';
}

const colorVariants = {
  blue: 'bg-blue-50 text-blue-600 border-blue-100',
  green: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  amber: 'bg-amber-50 text-amber-600 border-amber-100',
  red: 'bg-red-50 text-red-600 border-red-100',
  purple: 'bg-purple-50 text-purple-600 border-purple-100'
};

const iconBgVariants = {
  blue: 'bg-blue-100',
  green: 'bg-emerald-100',
  amber: 'bg-amber-100',
  red: 'bg-red-100',
  purple: 'bg-purple-100'
};

export function StatsCard({ 
  title, 
  value, 
  subtitle, 
  trend, 
  trendValue, 
  icon: Icon,
  color 
}: StatsCardProps) {
  return (
    <Card className={cn("border-l-4", colorVariants[color])}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
            <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
            {subtitle && (
              <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
            )}
            {trend && trendValue && (
              <div className="flex items-center gap-1 mt-2">
                {trend === 'up' && (
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                )}
                {trend === 'down' && (
                  <TrendingDown className="w-4 h-4 text-red-500" />
                )}
                {trend === 'stable' && (
                  <Minus className="w-4 h-4 text-slate-400" />
                )}
                <span className={cn(
                  "text-xs font-medium",
                  trend === 'up' && "text-emerald-600",
                  trend === 'down' && "text-red-600",
                  trend === 'stable' && "text-slate-500"
                )}>
                  {trendValue}
                </span>
              </div>
            )}
          </div>
          <div className={cn("p-3 rounded-xl", iconBgVariants[color])}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
