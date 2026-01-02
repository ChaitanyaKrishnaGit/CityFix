"use client";

import { useState, useEffect } from "react";
import { Map, Marker, Pin } from "@vis.gl/react-google-maps";
import { Home, Wrench } from "lucide-react";
import type { LatLng } from "@/lib/types";

type TrackingMapProps = {
  technicianLocation: LatLng;
  customerLocation: LatLng;
};

export default function TrackingMap({
  technicianLocation,
  customerLocation,
}: TrackingMapProps) {
  const [currentTechnicianLocation, setCurrentTechnicianLocation] =
    useState(technicianLocation);
  const [center, setCenter] = useState<LatLng | undefined>();

  useEffect(() => {
    // Calculate midpoint to center the map
    const midLat = (technicianLocation.lat + customerLocation.lat) / 2;
    const midLng = (technicianLocation.lng + customerLocation.lng) / 2;
    setCenter({ lat: midLat, lng: midLng });
  }, [technicianLocation, customerLocation]);

  useEffect(() => {
    // Simulate technician movement
    const interval = setInterval(() => {
      setCurrentTechnicianLocation((prev) => {
        const latStep = (customerLocation.lat - prev.lat) / 20; // Move 1/20th of the distance each step
        const lngStep = (customerLocation.lng - prev.lng) / 20;

        // Stop moving if very close
        if (Math.abs(customerLocation.lat - prev.lat) < 0.0001 && Math.abs(customerLocation.lng - prev.lng) < 0.0001) {
            clearInterval(interval);
            return customerLocation;
        }

        return {
          lat: prev.lat + latStep,
          lng: prev.lng + lngStep,
        };
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [customerLocation]);

  if (!center) {
    return <div className="flex items-center justify-center h-full bg-muted">Loading Map...</div>;
  }

  return (
    <Map
      style={{ width: "100%", height: "100%" }}
      defaultCenter={center}
      defaultZoom={13}
      gestureHandling={"greedy"}
      disableDefaultUI={true}
      mapId="cityfix-map"
    >
      <Marker position={customerLocation}>
        <Pin
          background={"hsl(var(--primary))"}
          borderColor={"hsl(var(--primary-foreground))"}
          glyphColor={"hsl(var(--primary-foreground))"}
        >
          <Home />
        </Pin>
      </Marker>

      <Marker position={currentTechnicianLocation}>
         <Pin
          background={"hsl(var(--accent))"}
          borderColor={"hsl(var(--accent-foreground))"}
          glyphColor={"hsl(var(--accent-foreground))"}
        >
          <Wrench />
        </Pin>
      </Marker>
    </Map>
  );
}
