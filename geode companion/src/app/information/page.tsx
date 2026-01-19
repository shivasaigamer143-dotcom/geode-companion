import { settlementInfo } from '@/lib/data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function InformationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-headline font-bold text-primary">Settlement Archives</h1>
        <p className="text-muted-foreground mt-2">
          Detailed information about the Geode settlement.
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <Accordion type="single" collapsible className="w-full" defaultValue="history">
            {settlementInfo.map((item) => {
              const Icon = item.icon;
              return (
              <AccordionItem value={item.id} key={item.id}>
                <AccordionTrigger className="text-xl font-headline px-6 py-4 hover:no-underline hover:bg-accent/50">
                    <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-primary" />
                        <span>{item.title}</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 border-t pt-4">
                  <div className="prose prose-invert text-foreground/80 max-w-none space-y-4 font-body"
                       dangerouslySetInnerHTML={{ __html: item.content }} />
                </AccordionContent>
              </AccordionItem>
            )})}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
