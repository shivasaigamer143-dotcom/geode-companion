'use client';

import { useState, useEffect } from 'react';
import type { Robot } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BatteryCharging, Bot, MapPin, Power, Activity, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function RobotStatusCard({ robot: initialRobot }: { robot: Robot }) {
  const [robot, setRobot] = useState(initialRobot);

  useEffect(() => {
    if (robot.status === 'low battery' && robot.battery <= 10) {
      const timer = setTimeout(() => {
        setRobot((prev) => ({
          ...prev,
          status: 'charging',
          location: 'Charging Station',
        }));
      }, 3000); // Simulate time to get to charging station
      return () => clearTimeout(timer);
    }

    if (robot.status === 'charging') {
      const interval = setInterval(() => {
        setRobot((prev) => {
          const newBattery = Math.min(prev.battery + 10, 100);
          if (newBattery === 100) {
            clearInterval(interval);
            return { ...prev, battery: newBattery, status: 'idle' };
          }
          return { ...prev, battery: newBattery };
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [robot.status, robot.battery]);

  const getStatusInfo = () => {
    switch (robot.status) {
      case 'idle':
        return {
          icon: <Bot className="text-muted-foreground" />,
          color: 'text-muted-foreground',
          text: 'Idle',
        };
      case 'patrolling':
        return {
          icon: <Activity className="text-blue-400" />,
          color: 'text-blue-400',
          text: 'Patrolling',
        };
      case 'charging':
        return {
          icon: <BatteryCharging className="text-primary animate-pulse" />,
          color: 'text-primary',
          text: 'Charging...',
        };
      case 'low battery':
        return {
          icon: <Power className="text-red-500 animate-pulse" />,
          color: 'text-red-500',
          text: 'Low Battery - Returning to Charge',
        };
      default:
        return {
          icon: <Bot className="text-muted-foreground" />,
          color: 'text-muted-foreground',
          text: 'Unknown',
        };
    }
  };

  const {
    icon: statusIcon,
    color: statusColor,
    text: statusText,
  } = getStatusInfo();

  const handleCharge = () => {
    if(robot.battery <= 10) {
      setRobot(prev => ({...prev, status: 'low battery'}));
    }
  }

  return (
    <Card className="transition-all hover:shadow-primary/20 hover:shadow-lg hover:border-primary/50">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="font-headline text-xl">{robot.name}</CardTitle>
                <CardDescription>{robot.model}</CardDescription>
            </div>
            <div className={cn('flex items-center gap-2 text-sm font-medium', statusColor)}>
                {statusIcon}
                <span>{statusText}</span>
            </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <MapPin className="h-4 w-4" />
            <span>Location: {robot.location}</span>
          </div>
           <div className="flex items-center gap-2 text-sm text-green-400 font-medium mb-1">
            <ShieldCheck className="h-4 w-4" />
            <span>Secure Connection</span>
          </div>
        </div>
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-muted-foreground">Battery</span>
            <span className={cn('text-sm font-bold', robot.battery <= 20 ? 'text-red-500' : 'text-primary')}>
              {robot.battery}%
            </span>
          </div>
          <Progress value={robot.battery} className="h-2" />
        </div>
        <div className="flex gap-2">
            <Button variant="outline" size="sm" className="w-full">
                Patrol
            </Button>
            <Button variant="secondary" size="sm" className="w-full" onClick={handleCharge} disabled={robot.battery > 10 || robot.status === 'charging'}>
                <Power className="mr-2 h-4 w-4"/>
                Charge
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
