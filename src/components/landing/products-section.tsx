import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: "product-one",
    title: "Quantum Analyzer",
    description: "State-of-the-art analysis tool for complex data sets.",
    price: "$4,999",
  },
  {
    id: "product-two",
    title: "Project Phoenix",
    description: "A complete project management suite for agile teams.",
    price: "$299/mo",
  },
  {
    id: "product-three",
    title: "Insight Engine",
    description: "AI-powered business intelligence and reporting.",
    price: "$799/mo",
  },
];

export function ProductsSection() {
  const productImages = PlaceHolderImages.filter(p => p.id.startsWith('product-'));

  return (
    <section id="products" className="py-12 sm:py-16 lg:py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-4xl">
            Our Top Products
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Discover the tools that are revolutionizing industries.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const image = productImages.find(img => img.id === product.id);
            return (
              <Card key={product.id} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                {image && (
                   <div className="relative w-full h-48">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline">{product.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{product.description}</p>
                </CardContent>
                <CardFooter className="flex justify-between items-center bg-secondary/30 pt-4">
                  <p className="text-xl font-bold text-primary">{product.price}</p>
                  <Button variant="outline">Learn More</Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
