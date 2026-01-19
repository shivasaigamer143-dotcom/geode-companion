
'use client';

import { useState } from 'react';
import { robots } from '@/lib/data';
import RobotStatusCard from '@/components/robot-control/robot-status-card';
import RobotCameraCard from '@/components/robot-control/robot-camera-card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import RobotCameraView from '@/components/robot-control/robot-camera-view';
import type { Robot } from '@/lib/types';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export default function RobotControlPage() {
  const [selectedRobot, setSelectedRobot] = useState<Robot | null>(null);

  const handleCardClick = (robot: Robot) => {
    setSelectedRobot(robot);
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] w-full flex-col @container">
      <div className="mb-4">
        <h1 className="text-4xl font-headline font-bold text-primary">Robot Control Center</h1>
        <p className="text-muted-foreground mt-2">
          Securely monitor and manage your assigned robotic units. Access is restricted and logged.
        </p>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-6 @[50rem]:grid-cols-3 @[80rem]:grid-cols-4">
        {/* Robot Status Column */}
        <ScrollArea className="h-full @[50rem]:col-span-1">
          <div className="flex flex-col gap-4 pr-4">
            <h2 className="font-headline text-lg font-bold text-primary">Unit Status</h2>
            {robots.map((robot) => (
              <RobotStatusCard key={robot.id} robot={robot} />
            ))}
          </div>
          <ScrollBar orientation="vertical" />
        </ScrollArea>
        
        {/* Camera Feeds Grid */}
        <div className="h-full @[50rem]:col-span-2 @[80rem]:col-span-3">
          <h2 className="mb-4 font-headline text-lg font-bold text-primary">Live Camera Feeds</h2>
          <ScrollArea className="h-[calc(100%-2.5rem)]">
            <div className="grid grid-cols-1 gap-4 @[30rem]:grid-cols-2 @[90rem]:grid-cols-3">
              {robots.map((robot) => (
                <RobotCameraCard key={robot.id} robot={robot} onClick={() => handleCardClick(robot)} />
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Full Screen Camera Modal */}
      <Dialog open={!!selectedRobot} onOpenChange={() => setSelectedRobot(null)}>
        <DialogContent className="max-w-4xl p-0">
          {selectedRobot && (
            <>
              <DialogHeader className="p-4 pb-0">
                <DialogTitle className="font-headline text-2xl text-primary">
                  Full Feed: {selectedRobot.name} - {selectedRobot.model}
                </DialogTitle>
              </DialogHeader>
              <div className="p-4 pt-2">
                <RobotCameraView />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
