import type { StatusMetric } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export default function StatusCard({ metric }: { metric: StatusMetric }) {
  const Icon = metric.icon;

  const getChangeIcon = () => {
    if (metric.changeType === 'increase') return <ArrowUpRight className="h-4 w-4" />;
    if (metric.changeType === 'decrease') return <ArrowDownRight className="h-4 w-4" />;
    return <Minus className="h-4 w-4" />;
  };

  return (
    <Card className="bg-card/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{metric.label}</CardTitle>
        <Icon className="h-5 w-5 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold font-headline text-foreground">
          {metric.value}
          <span className="text-2xl text-muted-foreground">{metric.unit}</span>
        </div>
        {metric.change && (
          <div
            className={cn(
              'text-xs text-muted-foreground flex items-center gap-1 mt-1',
              metric.changeType === 'increase' && 'text-green-400',
              metric.changeType === 'decrease' && 'text-red-400'
            )}
          >
            {getChangeIcon()}
            <span>{metric.change} from last cycle</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
