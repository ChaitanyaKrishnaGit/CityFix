import { OrderCard } from "@/components/app/order-card";
import { orders as mockOrders } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function OrdersPage() {
  const activeOrders = mockOrders.filter(
    (order) => order.status !== "Completed" && order.status !== "Cancelled"
  );
  const pastOrders = mockOrders.filter(
    (order) => order.status === "Completed" || order.status === "Cancelled"
  );

  return (
    <div className="container mx-auto">
      <h1 className="font-headline text-3xl font-bold tracking-tight mb-6">
        My Orders
      </h1>
      <Tabs defaultValue="active" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
        </TabsList>
        <TabsContent value="active">
          <div className="mt-6 grid gap-4">
            {activeOrders.length > 0 ? (
              activeOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))
            ) : (
              <div className="text-center py-16 text-muted-foreground">
                <p>You have no active orders.</p>
              </div>
            )}
          </div>
        </TabsContent>
        <TabsContent value="past">
          <div className="mt-6 grid gap-4">
            {pastOrders.length > 0 ? (
              pastOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))
            ) : (
              <div className="text-center py-16 text-muted-foreground">
                <p>You have no past orders.</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
