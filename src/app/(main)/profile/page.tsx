import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { users, transactions, orders } from "@/lib/data";
import { IndianRupee, MapPin, Phone, Star } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const user = users[0]; // Mock user
  const userTransactions = transactions.filter((t) => t.userId === user.id);
  const userOrders = orders.filter((o) => o.userId === user.id);

  return (
    <div className="container mx-auto space-y-8">
      <Card>
        <CardHeader>
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <Avatar className="h-24 w-24 border-2 border-primary">
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="font-headline text-3xl font-bold">{user.name}</h1>
              <p className="text-muted-foreground">
                Member since {new Date(user.memberSince).toLocaleDateString()}
              </p>
              <div className="mt-2 flex items-center justify-center gap-4 text-sm text-muted-foreground sm:justify-start">
                <span className="flex items-center">
                  <MapPin className="mr-1 h-4 w-4" /> {user.location}
                </span>
                <span className="flex items-center">
                  <Phone className="mr-1 h-4 w-4" /> {user.phone}
                </span>
              </div>
            </div>
            <Button>Edit Profile</Button>
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>
              A summary of your recent service requests.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {userOrders.slice(0, 3).map((order) => (
                <li key={order.id} className="flex items-center">
                  <div className="flex-1">
                    <p className="font-semibold">{order.serviceName}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(order.date).toLocaleDateString()} - {order.status}
                    </p>
                  </div>
                  <div className="font-medium">
                    ₹{order.cost.toLocaleString()}
                  </div>
                </li>
              ))}
            </ul>
             <Button variant="link" className="p-0 mt-4 h-auto" asChild>
                <Link href="/orders">View all orders</Link>
             </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>
              Your recent payments and transactions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {userTransactions.slice(0, 3).map((tx) => (
                <li key={tx.id} className="flex items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary">
                    <IndianRupee className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="font-semibold">{tx.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(tx.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className={`font-medium ${tx.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                    {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
