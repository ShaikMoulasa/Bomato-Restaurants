import { useEffect, useMemo, useState } from "react";
import { useRoute, Link } from "wouter";
import { CheckCircle2, ChefHat, Clock } from "lucide-react";
import { getRestaurant } from "@/lib/mock-data";
import { useOrder, clearOrder } from "@/lib/order-store";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/not-found";

function generateOrderId() {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `BMT-${n}`;
}

export default function ConfirmationPage() {
  const [, params] = useRoute("/restaurants/:id/confirmation");
  const id = params?.id;
  const restaurant = id ? getRestaurant(id) : undefined;
  const order = useOrder();

  const search = typeof window !== "undefined" ? window.location.search : "";
  const method = new URLSearchParams(search).get("method") ?? "upi";
  const isCod = method === "cod";

  const [orderId] = useState(generateOrderId);

  const lineItems = useMemo(() => {
    if (!restaurant) return [];
    return restaurant.menu
      .map((item) => ({ item, qty: order.quantities[item.id] ?? 0 }))
      .filter(({ qty }) => qty > 0);
  }, [restaurant, order.quantities]);

  const grandTotal = useMemo(
    () => lineItems.reduce((sum, { item, qty }) => sum + item.price * qty, 0),
    [lineItems],
  );

  // Clear the cart once the user lands on the confirmation page.
  useEffect(() => {
    return () => clearOrder();
  }, []);

  if (!restaurant) return <NotFound />;

  const methodLabel =
    method === "upi"
      ? "UPI"
      : method === "card"
      ? "Credit / Debit Card"
      : "Cash on Delivery";

  return (
    <div className="min-h-[100dvh] bg-background">
      <header className="border-b border-border bg-card/60 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-5 md:px-12 py-4 flex items-center justify-center gap-2">
          <ChefHat className="w-5 h-5 text-primary" />
          <span className="font-bold">Bomato</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-5 md:px-12 pt-12 pb-16">
        <div className="text-center mb-10 animate-in fade-in zoom-in-95 duration-500">
          <div className="mx-auto w-20 h-20 rounded-full bg-primary/15 text-primary flex items-center justify-center mb-5">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground mb-2">
            {isCod ? "Order Placed!" : "Payment Successful!"}
          </h1>
          <p className="text-muted-foreground">
            {isCod
              ? "Your order has been placed. Please keep cash ready for delivery."
              : "Thanks for your order — we've received your payment."}
          </p>
        </div>

        <div className="bg-card border border-border rounded-3xl shadow-sm overflow-hidden">
          <div className="px-5 md:px-6 py-4 border-b border-border flex items-center justify-between gap-4">
            <div>
              <div className="text-xs text-muted-foreground">Order ID</div>
              <div className="font-semibold tabular-nums">{orderId}</div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              ~30-40 min
            </div>
          </div>

          <div className="px-5 md:px-6 py-4 border-b border-border">
            <div className="text-xs text-muted-foreground mb-1">Restaurant</div>
            <div className="font-semibold">{restaurant.name}</div>
          </div>

          {lineItems.length > 0 && (
            <ul className="divide-y divide-border">
              {lineItems.map(({ item, qty }) => (
                <li
                  key={item.id}
                  className="flex items-center gap-4 px-5 md:px-6 py-3"
                >
                  <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold tabular-nums text-sm">
                    {qty}×
                  </div>
                  <div className="flex-1 min-w-0 font-medium truncate">
                    {item.name}
                  </div>
                  <div className="shrink-0 font-semibold tabular-nums">
                    ${(item.price * qty).toFixed(2)}
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="border-t border-border bg-muted/30 px-5 md:px-6 py-4 space-y-2">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Payment method</span>
              <span className="font-medium text-foreground">{methodLabel}</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-medium text-muted-foreground">
                {isCod ? "Amount due" : "Amount paid"}
              </span>
              <span className="text-2xl font-extrabold text-foreground tabular-nums">
                ${grandTotal.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link href="/" className="flex-1">
            <Button className="w-full h-12 rounded-xl text-base font-semibold">
              Back to Home
            </Button>
          </Link>
          <Link href={`/restaurants/${restaurant.id}`} className="flex-1">
            <Button
              variant="outline"
              className="w-full h-12 rounded-xl text-base font-semibold"
            >
              Order from {restaurant.name} again
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
