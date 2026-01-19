'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Camera, CameraOff, Loader } from 'lucide-react';

export default function RobotCameraView({ showHeader = false }: { showHeader?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [errorState, setErrorState] = useState<{ title: string; description: string } | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasCameraPermission(false);
        const err = {
          title: 'Unsupported Browser',
          description: 'Your browser does not support camera access.',
        };
        setErrorState(err);
        toast({ variant: 'destructive', ...err });
        return;
      }
      
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = devices.filter(device => device.kind === 'videoinput');

        if (videoDevices.length === 0) {
          setHasCameraPermission(false);
           const err = {
             title: 'No Camera Found',
             description: 'No camera device was found. Please connect a camera and try again.',
           };
          setErrorState(err);
          toast({ variant: 'destructive', ...err });
          return;
        }

        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error: any) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);

        let err;
        if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
           err = {
             title: 'No Camera Found',
             description: 'No camera device was found. Please connect a camera and try again.',
           };
        } else if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
             err = {
                title: 'Camera Access Denied',
                description: 'Please enable camera permissions in your browser settings to use this feature.',
             };
        } else {
            err = {
                title: 'Camera Error',
                description: 'An unexpected error occurred while accessing the camera.',
            };
        }
        setErrorState(err);
        toast({ variant: 'destructive', ...err });
      }
    };

    getCameraPermission();
    
    // Cleanup function to stop the camera stream when the component unmounts
    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast]);

  return (
    <Card className="relative aspect-video w-full overflow-hidden">
      <CardContent className="p-0">
        <div className="absolute inset-0 flex items-center justify-center bg-card-foreground/5">
          {hasCameraPermission === null && (
            <div className="text-center text-muted-foreground flex flex-col items-center gap-2">
              <Loader className="animate-spin h-8 w-8" />
              <p>Requesting camera access...</p>
            </div>
          )}

          <video ref={videoRef} className="h-full w-full object-cover" autoPlay muted playsInline />

          {hasCameraPermission === false && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/90 p-4 text-center">
                <CameraOff className="mb-4 h-12 w-12 text-muted-foreground/50" />
                {errorState && (
                  <Alert variant="destructive" className="max-w-sm">
                      <AlertTitle>{errorState.title}</AlertTitle>
                      <AlertDescription>
                          {errorState.description}
                      </AlertDescription>
                  </Alert>
                )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
