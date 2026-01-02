'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MapPin } from 'lucide-react';

interface LocationSwitcherProps {
  location: string;
  onLocationChange: (newLocation: string) => void;
}

export default function LocationSwitcher({
  location,
  onLocationChange,
}: LocationSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [newLocation, setNewLocation] = useState(location);

  const handleSave = () => {
    onLocationChange(newLocation);
    setIsOpen(false);
  };

  return (
    <>
      <Button
        variant="outline"
        className="mt-4 sm:mt-0"
        onClick={() => setIsOpen(true)}
      >
        <MapPin className="mr-2 h-4 w-4" />
        {location}
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change Location</DialogTitle>
            <DialogDescription>
              Enter your city to find services near you.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="location-input">City, Country</Label>
            <Input
              id="location-input"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              placeholder="e.g. Mumbai, India"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
