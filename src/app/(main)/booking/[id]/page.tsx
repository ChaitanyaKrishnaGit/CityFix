'use client';

import { APIProvider } from "@vis.gl/react-google-maps";
import { notFound, useParams } from "next/navigation";
import { orders, technicians } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Phone, Star } from "lucide-react";
import TrackingMap from "@/components/app/tracking-map";
import { Separator } from "@/components/ui/separator";
import { useEffect, useState } from "react";
import type { Order } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function BookingPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const [order, setOrder] = useState<Order | undefined>(undefined);
  
  useEffect(() => {
    if (id) {
      const foundOrder = orders.find((o) => o.id === id);
      if (foundOrder) {
        setOrder(foundOrder);
      } else {
        notFound();
      }
    }
  }, [id]);

  if (!order) {
    return (
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
             <Skeleton className="h-[400px] w-full md:h-[600px]" />
          </div>
          <div className="lg:col-span-1">
             <Skeleton className="h-[400px] w-full" />
          </div>
        </div>
      </div>
    )
  }

  const technician = technicians.find((t) => t.id === order.technicianId);
  if (!technician) {
    notFound();
  }

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""}>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden h-[400px] md:h-[600px]">
              <TrackingMap
                technicianLocation={technician.locationCoords}
                customerLocation={order.customerLocationCoords}
              />
            </Card>
          </div>
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">
                  Technician on the way!
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 border">
                    <AvatarImage
                      src={technician.avatarUrl}
                      alt={technician.name}
                    />
                    <AvatarFallback>
                      {technician.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-lg">{technician.name}</p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-500" />{" "}
                      {technician.rating}
                    </div>
                  </div>
                </div>
                <Separator />
                <div>
                    <h4 className="font-semibold mb-2">Status</h4>
                    <p className="text-primary font-medium">{order.status}</p>
                    <p className="text-sm text-muted-foreground">Estimated arrival in {order.etaMinutes} minutes.</p>
                </div>
                <Separator />
                <div>
                     <h4 className="font-semibold mb-2">Service</h4>
                     <p>{order.serviceName}</p>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                    <p className="text-muted-foreground">Contact Technician</p>
                    <a href={`tel:${technician.phone}`}>
                        <Phone className="w-5 h-5 text-primary"/>
                    </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </APIProvider>
  );
}
