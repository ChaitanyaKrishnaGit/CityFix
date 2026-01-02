import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Technician } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Star } from "lucide-react";
import { Badge } from "../ui/badge";

type TechnicianCardProps = {
  technician: Technician;
};

export function TechnicianCard({ technician }: TechnicianCardProps) {
  return (
    <Card className="p-4">
      <CardContent className="p-0 flex flex-col h-full">
        <div className="flex items-center space-x-4 mb-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={technician.avatarUrl} alt={technician.name} />
            <AvatarFallback>{technician.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold text-lg">{technician.name}</p>
            <div className="flex items-center text-sm text-muted-foreground">
              <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-500" />
              {technician.rating} ({technician.reviews} reviews)
            </div>
          </div>
        </div>
        <div className="mb-4 flex-grow">
            <p className="text-sm text-muted-foreground">{technician.bio}</p>
        </div>
        <div className="flex-grow-0">
            <Button className="w-full" asChild>
                <Link href={`/booking/${technician.id}`}>Book Now</Link>
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
