import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Order } from "@/lib/types";
import { technicians } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { ArrowRight, Star } from "lucide-react";

type OrderCardProps = {
  order: Order;
};

export function OrderCard({ order }: OrderCardProps) {
  const technician = technicians.find((t) => t.id === order.technicianId);

  const getBadgeVariant = (status: Order["status"]) => {
    switch (status) {
      case "Completed":
        return "default";
      case "Cancelled":
        return "destructive";
      case "On the way":
      case "Pending":
      case "In Progress":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
            <div>
                 <CardTitle className="font-headline text-xl">{order.serviceName}</CardTitle>
                <CardDescription>
                    Order #{order.id} -{" "}
                    {new Date(order.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    })}
                </CardDescription>
            </div>
            <Badge variant={getBadgeVariant(order.status)} className="mt-2 sm:mt-0">
                {order.status}
            </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {technician && (
          <div className="flex items-center space-x-4">
            <Avatar>
              <AvatarImage src={technician.avatarUrl} alt={technician.name} />
              <AvatarFallback>{technician.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium leading-none">
                {technician.name}
              </p>
              <div className="flex items-center text-sm text-muted-foreground">
                <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-500" />
                {technician.rating}
              </div>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div className="font-semibold text-lg">
            Total: ₹{order.cost.toLocaleString()}
        </div>
        {(order.status === "On the way" || order.status === "In Progress") ? (
            <Button asChild>
                <Link href={`/booking/${order.id}`}>Track Order <ArrowRight className="ml-2 h-4 w-4"/></Link>
            </Button>
        ) : (
            <Button variant="outline">View Details</Button>
        )}
      </CardFooter>
    </Card>
  );
}
