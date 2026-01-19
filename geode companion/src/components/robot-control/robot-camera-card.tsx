'use client';

import type { Robot } from '@/lib/types';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import RobotCameraView from './robot-camera-view';
import { Expand, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/button';

export default function RobotCameraCard({ robot, onClick }: { robot: Robot, onClick: () => void }) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-primary/20 hover:shadow-lg hover:border-primary/50">
      <div className="relative">
        <RobotCameraView />
        <Button 
          size="icon" 
          variant="ghost" 
          className="absolute top-2 right-2 h-7 w-7 text-white bg-black/30 hover:bg-black/50 hover:text-white"
          onClick={onClick}
        >
          <Expand className="h-4 w-4" />
        </Button>
      </div>
      <CardHeader className="p-3">
        <CardTitle className="font-headline text-base">{robot.name}</CardTitle>
        <div className="flex justify-between items-center">
            <CardDescription className="text-xs">{robot.model}</CardDescription>
            <div className="flex items-center gap-1 text-xs text-green-400 font-medium">
                <ShieldCheck className="h-3 w-3" />
                <span>Secure</span>
            </div>
        </div>
      </CardHeader>
    </Card>
  );
}
