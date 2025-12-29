import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ToyBrick, Video, Mic, Move, Activity } from 'lucide-react';
import type { SVGProps } from 'react';

const TreatDispenserIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M14 11l5-5" />
        <path d="M19 11a5 5 0 0 0-10 0" />
        <path d="M22 11h-2" />
        <path d="M4 22V8a2 2 0 0 1 2-2h4" />
        <path d="m4 12 5-5" />
        <path d="M9 7a5 5 0 0 0-5 5" />
    </svg>
);


const features = [
  {
    icon: <ToyBrick className="w-8 h-8 text-primary" />,
    title: 'Smart Playtime',
    description: 'Autonomous and scheduled play sessions to keep your pet engaged and active.',
  },
  {
    icon: <TreatDispenserIcon className="w-8 h-8 text-primary" />,
    title: 'Treat Dispenser',
    description: 'Reward your furry friend with their favorite treats, even when you\'re not home.',
  },
  {
    icon: <Video className="w-8 h-8 text-primary" />,
    title: 'HD Video Streaming',
    description: 'Check in on your pet anytime with a crystal-clear 1080p wide-angle camera.',
  },
  {
    icon: <Mic className="w-8 h-8 text-primary" />,
    title: 'Two-Way Audio',
    description: 'Talk to your pet and hear them back, providing comfort and connection.',
  },
  {
    icon: <Move className="w-8 h-8 text-primary" />,
    title: 'Laser Chase',
    description: 'An interactive laser pointer game that provides endless fun and exercise.',
  },
  {
    icon: <Activity className="w-8 h-8 text-primary" />,
    title: 'Wellness Tracking',
    description: 'Monitor your pet\'s activity levels and get insights into their daily routine and health.',
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Everything Your Pet Needs</h2>
          <p className="mt-2 text-lg text-muted-foreground">
            PawMe is packed with features to ensure your pet is never lonely or bored.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="flex flex-col text-center items-center p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="p-0">
                <div className="bg-accent rounded-full p-4 mb-4 inline-flex">
                  {feature.icon}
                </div>
                <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-2">
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
