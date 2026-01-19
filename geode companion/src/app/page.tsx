'use client';

import { settlementStatus, mockUserProfile } from '@/lib/data';
import StatusCard from '@/components/dashboard/status-card';
import NewsFeed from '@/components/dashboard/news-feed';
import MealReminderCard from '@/components/dashboard/meal-reminder-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap, Trash2 } from 'lucide-react';

function UserDataCard({
  icon,
  title,
  value,
  unit,
  description,
}: {
  icon: React.ElementType;
  title: string;
  value: React.ReactNode;
  unit: string;
  description: string;
}) {
  const Icon = icon;
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg font-headline">
          <Icon className="w-5 h-5 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold font-headline text-primary">
          {value}
          <span className="text-xl text-primary/80">{unit}</span>
        </div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const userProfile = mockUserProfile;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-headline font-bold text-primary animate-pulse">
          Welcome, {userProfile?.displayName || 'Settler'}
        </h1>
        <p className="text-muted-foreground">Here is the current status of the Geode settlement.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {settlementStatus.map((metric) => (
          <StatusCard key={metric.label} metric={metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <NewsFeed />
        </div>
        <div className="flex flex-col gap-6">
          <UserDataCard
            icon={Zap}
            title="Electricity Usage"
            value={userProfile.electricityUsage}
            unit=" kWh"
            description="Current cycle consumption"
          />
          <UserDataCard
            icon={Trash2}
            title="Resource Wastage"
            value={userProfile.resourceWastage}
            unit="%"
            description="Recycling efficiency delta"
          />
          <MealReminderCard />
        </div>
      </div>
    </div>
  );
}
