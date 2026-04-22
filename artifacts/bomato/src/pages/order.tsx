import { useRoute, Link } from "wouter";
import { ArrowLeft, ShoppingBag, CreditCard } from "lucide-react";
import { getRestaurant } from "@/lib/mock-data";
import { useOrder } from "@/lib/order-store";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/not-found";

export default function OrderPage() {
  const [, params] = useRoute("/restaurants/:id/order");
  const id = params?.id;
  const restaurant = id ? getRestaurant(id) : undefined;
  const order = useOrder();
  const { toast } = useToast();

  if (!restaurant) return <NotFound />;

  const lineItems = restaurant.menu
    .map((item) => ({ item, qty: order.quantities[item.id] ?? 0 }))
    .filter(({ qty }) => qty > 0);

  const grandTotal = lineItems.reduce(
    (sum, { item, qty }) => sum + item.price * qty,
    0,
  );

  const handlePayment = () => {
    toast({
      title: "Proceeding to payment",
      description: "Payment flow is not implemented in this demo.",
    });
  };

  return (
    <div className="min-h-[100dvh] bg-background pb-32">
      {/* Header */}
      <header className="border-b border-border bg-card/60 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-3xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-4">
          <Link href={`/restaurants/${restaurant.id}`}>
            <Button variant="ghost" size="sm" className="gap-2 -ml-2 rounded-full">
              <ArrowLeft className="h-4 w-4" />
              Back to menu
            </Button>
          </Link>
          <div className="text-right">
            <div className="text-xs text-muted-foreground">Order from</div>
            <div className="font-semibold text-sm">{restaurant.name}</div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 md:px-12 pt-10">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground mb-2">
            Order Summary
          </h1>
          <p className="text-muted-foreground">
            Review your selections before proceeding to payment.
          </p>
        </div>

        {lineItems.length === 0 ? (
          <div className="bg-card border border-border rounded-3xl p-12 text-center shadow-sm">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-7 h-7 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Your order is empty
            </h3>
            <p className="text-muted-foreground mb-6">
              Add items from the menu to get started.
            </p>
            <Link href={`/restaurants/${restaurant.id}`}>
              <Button className="rounded-xl">Browse menu</Button>
            </Link>
          </div>
        ) : (
          <div className="bg-card border border-border rounded-3xl shadow-sm overflow-hidden">
            <ul className="divide-y divide-border">
              {lineItems.map(({ item, qty }) => {
                const lineTotal = item.price * qty;
                return (
                  <li
                    key={item.id}
                    className="flex items-start gap-5 p-5 md:p-6"
                  >
                    <div className="shrink-0 w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-semibold tabular-nums">
                      {qty}×
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground leading-tight mb-1">
                        {item.name}
                      </h4>
                      <p className="text-sm text-muted-foreground tabular-nums">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-semibold text-foreground tabular-nums">
                        ${lineTotal.toFixed(2)}
                      </div>
                      <div className="text-xs text-muted-foreground tabular-nums">
                        {qty} × ${item.price.toFixed(2)}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-border bg-muted/30 px-5 md:px-6 py-5 flex items-baseline justify-between">
              <span className="text-base font-medium text-muted-foreground">
                Grand total
              </span>
              <span className="text-2xl md:text-3xl font-extrabold text-foreground tabular-nums">
                ${grandTotal.toFixed(2)}
              </span>
            </div>
          </div>
        )}
      </main>

      {lineItems.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-30 px-4 pb-5 pt-3 pointer-events-none">
          <div className="max-w-2xl mx-auto pointer-events-auto">
            <Button
              className="w-full h-14 rounded-2xl shadow-2xl text-base font-semibold gap-3 px-5"
              onClick={handlePayment}
            >
              <CreditCard className="h-5 w-5" />
              Proceed to Payment
              <span className="ml-auto tabular-nums">
                ${grandTotal.toFixed(2)}
              </span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
