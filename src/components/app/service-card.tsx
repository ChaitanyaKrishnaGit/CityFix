import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Service, ImagePlaceholder } from "@/lib/types";
import { ArrowRight } from "lucide-react";

type ServiceCardProps = {
  service: Service;
  image?: ImagePlaceholder;
};

export function ServiceCard({ service, image }: ServiceCardProps) {
  return (
    <Link href={`/service/${service.id}`}>
      <Card className="group h-full flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative aspect-4/3 w-full">
            {image ? (
              <Image
                src={image.imageUrl}
                alt={service.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
                data-ai-hint={image.imageHint}
              />
            ) : (
              <div className="bg-secondary flex items-center justify-center h-full">
                <span className="text-muted-foreground text-sm">No Image</span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="font-headline text-base font-medium">
            {service.name}
          </CardTitle>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <div className="text-sm font-semibold text-primary flex items-center">
            Book Now <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
