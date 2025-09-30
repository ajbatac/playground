import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section id="cta" className="bg-primary text-primary-foreground py-16 sm:py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-4xl">
          Ready to Elevate Your Business?
        </h2>
        <p className="mt-4 text-lg max-w-2xl mx-auto">
          Let's discuss how our solutions can help you achieve your goals. Schedule a free, no-obligation consultation with our experts today.
        </p>
        <div className="mt-8">
          <Button 
            size="lg"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold"
          >
            Request a Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
