import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-primary-foreground">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight">
          Professional Solutions, Tailored for You
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-primary-foreground/80">
          We provide expert services to help your business thrive in a competitive landscape. Discover our offerings and let's build something great together.
        </p>
        <div className="mt-8 flex justify-center">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Request a Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
