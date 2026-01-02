'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import AiSearchBar from '@/components/app/ai-search-bar';
import { services } from '@/lib/data';
import { ServiceCard } from '@/components/app/service-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import LocationSwitcher from '@/components/app/location-switcher';

export default function HomePage() {
  const [location, setLocation] = useState('Bengaluru, India');
  const heroImages = [
    PlaceHolderImages.find((img) => img.id === 'hero1'),
    PlaceHolderImages.find((img) => img.id === 'hero2'),
    PlaceHolderImages.find((img) => img.id === 'hero3'),
  ].filter(Boolean);

  return (
    <div className="container mx-auto">
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground">
            Hi, Welcome!
          </h1>
          <p className="text-muted-foreground">
            What service do you need today?
          </p>
        </div>
        <LocationSwitcher location={location} onLocationChange={setLocation} />
      </header>

      <div className="mb-8">
        <AiSearchBar />
      </div>

      {heroImages.length > 0 && (
        <div className="mb-12">
          <Carousel
            className="w-full"
            opts={{
              align: 'start',
              loop: true,
            }}
          >
            <CarouselContent>
              {heroImages.map((image, index) => (
                <CarouselItem key={index}>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="aspect-w-16 aspect-h-6 relative">
                        <Image
                          src={image!.imageUrl}
                          alt={image!.description}
                          fill
                          data-ai-hint={image!.imageHint}
                          className="object-cover"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-headline text-2xl font-semibold">
            Services Catalog
          </h2>
          <Button variant="link" asChild>
            <Link href="#">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {services.map((service) => {
            const image = PlaceHolderImages.find(
              (img) => img.id === service.id
            );
            return (
              <ServiceCard key={service.id} service={service} image={image} />
            );
          })}
        </div>
      </section>
    </div>
  );
}
