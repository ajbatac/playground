import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: "logo-alpha",
    name: "Sarah Johnson",
    company: "Alpha Innovations",
    testimonial: "Working with AJ has been a game-changer for our business. Their expertise and dedication are second to none. We've seen a significant increase in our productivity and ROI.",
    rating: 5,
  },
  {
    id: "logo-beta",
    name: "Michael Chen",
    company: "Beta Solutions",
    testimonial: "The team at AJ is incredibly knowledgeable and responsive. They delivered a solution that perfectly met our needs and exceeded our expectations. Highly recommended!",
    rating: 5,
  },
  {
    id: "logo-gamma",
    name: "Emily Rodriguez",
    company: "Gamma Corp",
    testimonial: "I was impressed by their professionalism and the quality of their work. They are true partners who are invested in your success. An absolute pleasure to work with.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const logoImages = PlaceHolderImages.filter(p => p.id.startsWith('logo-'));

  return (
    <section id="testimonials" className="py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-4xl">
            Trusted by Industry Leaders
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our clients love our work. See what they have to say.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => {
            const image = logoImages.find(img => img.id === testimonial.id);
            return (
              <Card key={testimonial.id} className="flex flex-col justify-between shadow-sm hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="italic text-foreground">
                    "{testimonial.testimonial}"
                  </blockquote>
                </CardContent>
                <CardFooter className="flex items-center gap-4 bg-secondary/30 pt-4 mt-4">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={40}
                      height={40}
                      className="rounded-full"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
