import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from './ui/button';

const HeroSection = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'pawme-hero');

  return (
    <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter">
          Meet PawMe, Your Pet's New Best Friend
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-primary-foreground/80">
          The revolutionary smart companion robot that keeps your pet happy, healthy, and entertained while you're away.
        </p>
        <div className="mt-8 flex justify-center">
          <Button size="lg" className="font-headline text-lg">
            Reserve Yours Today
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
