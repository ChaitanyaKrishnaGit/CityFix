'use client';

import { useState, useEffect, useMemo } from 'react';
import { Map, Marker, Pin } from '@vis.gl/react-google-maps';
import { Home, Wrench } from 'lucide-react';
import type { LatLng } from '@/lib/types';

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

  const center = useMemo(() => {
    const midLat = (technicianLocation.lat + customerLocation.lat) / 2;
    const midLng = (technicianLocation.lng + customerLocation.lng) / 2;
    return { lat: midLat, lng: midLng };
  }, [technicianLocation, customerLocation]);

  const zoom = useMemo(() => {
    const bounds = {
        north: Math.max(technicianLocation.lat, customerLocation.lat),
        south: Math.min(technicianLocation.lat, customerLocation.lat),
        east: Math.max(technicianLocation.lng, customerLocation.lng),
        west: Math.min(technicianLocation.lng, customerLocation.lng),
    };
    const worldDim = { height: 256, width: 256 };
    const ZOOM_MAX = 21;

    function latRad(lat: number) {
        const sin = Math.sin(lat * Math.PI / 180);
        const radX2 = Math.log((1 + sin) / (1 - sin)) / 2;
        return Math.max(Math.min(radX2, Math.PI), -Math.PI) / 2;
    }

    const latFraction = (latRad(bounds.north) - latRad(bounds.south)) / Math.PI;
    const lngDiff = bounds.east - bounds.west;
    const lngFraction = (lngDiff < 0 ? lngDiff + 360 : lngDiff) / 360;

    const latZoom = Math.floor(Math.log(worldDim.height / latFraction) / Math.LN2);
    const lngZoom = Math.floor(Math.log(worldDim.width / lngFraction) / Math.LN2);

    return Math.min(latZoom, lngZoom, ZOOM_MAX) - 1;
  }, [technicianLocation, customerLocation]);


  useEffect(() => {
    // Simulate technician movement
    const totalSteps = 100;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      if (currentStep > totalSteps) {
        clearInterval(interval);
        setCurrentTechnicianLocation(customerLocation);
        return;
      }
      
      const fraction = currentStep / totalSteps;
      const lat = technicianLocation.lat + (customerLocation.lat - technicianLocation.lat) * fraction;
      const lng = technicianLocation.lng + (customerLocation.lng - technicianLocation.lng) * fraction;

      setCurrentTechnicianLocation({ lat, lng });

    }, 100); // Update every 100ms for smoother animation

    return () => clearInterval(interval);
  }, [customerLocation, technicianLocation]);

  if (!center) {
    return (
      <div className="flex h-full items-center justify-center bg-muted">
        Loading Map...
      </div>
    );
  }

  return (
    <Map
      style={{ width: '100%', height: '100%' }}
      defaultCenter={center}
      defaultZoom={12}
      center={center}
      zoom={zoom}
      gestureHandling={'greedy'}
      disableDefaultUI={true}
      mapId="cityfix-map"
    >
      <Marker position={customerLocation}>
        <Pin
          background={'hsl(var(--primary))'}
          borderColor={'hsl(var(--primary-foreground))'}
          glyphColor={'hsl(var(--primary-foreground))'}
        >
          <Home />
        </Pin>
      </Marker>

      <Marker position={currentTechnicianLocation}>
        <Pin
          background={'hsl(var(--accent))'}
          borderColor={'hsl(var(--accent-foreground))'}
          glyphColor={'hsl(var(--accent-foreground))'}
        >
          <Wrench />
        </Pin>
      </Marker>
    </Map>
  );
}
