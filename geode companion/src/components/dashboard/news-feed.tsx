'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { handleNewsAlertCheck } from '@/lib/actions';
import { newsFeed } from '@/lib/data';
import type { NewsItem } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Siren } from 'lucide-react';

export default function NewsFeed() {
  const { toast } = useToast();
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

  const onCheckAlert = async (item: NewsItem) => {
    setLoadingStates((prev) => ({ ...prev, [item.id]: true }));
    try {
      const { shouldAlert: showAlert, alertMessage } = await handleNewsAlertCheck(item.headline, item.content);
      if (showAlert) {
        toast({
          title: 'Colony-wide Alert',
          description: alertMessage,
          variant: 'destructive',
          duration: 9000,
        });
      } else {
        toast({
          title: 'Situation Normal',
          description: 'This news item does not require a colony-wide alert.',
          duration: 5000,
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to check alert status.',
        variant: 'destructive'
      })
    } finally {
      setLoadingStates((prev) => ({ ...prev, [item.id]: false }));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Local News & Events</CardTitle>
        <CardDescription>Updates from your sector and beyond.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {newsFeed.map((item) => {
          const image = PlaceHolderImages.find((img) => img.id === item.imageId);
          return (
            <div key={item.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
              {image && (
                 <div className="md:col-span-1 rounded-md overflow-hidden aspect-video md:aspect-square">
                    <Image
                      src={image.imageUrl}
                      alt={item.headline}
                      data-ai-hint={image.imageHint}
                      width={200}
                      height={200}
                      className="object-cover w-full h-full"
                    />
                 </div>
              )}
              <div className={image ? "md:col-span-3" : "md:col-span-4"}>
                <Badge variant="outline" className="mb-2 text-primary border-primary">{item.category}</Badge>
                <h3 className="font-headline text-lg font-bold text-foreground">{item.headline}</h3>
                <p className="text-sm text-muted-foreground mt-1 mb-3">{item.content}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{item.author} - {item.timestamp}</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onCheckAlert(item)}
                    disabled={loadingStates[item.id]}
                  >
                    <Siren className="mr-2 h-4 w-4" />
                    {loadingStates[item.id] ? 'Analyzing...' : 'Check Alert'}
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
