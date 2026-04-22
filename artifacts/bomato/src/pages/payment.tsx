import { useMemo, useState } from "react";
import { useRoute, Link, useLocation } from "wouter";
import { ArrowLeft, Loader2, Smartphone, CreditCard, Banknote } from "lucide-react";
import { getRestaurant } from "@/lib/mock-data";
import { useOrder } from "@/lib/order-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import NotFound from "@/pages/not-found";

type PaymentMethod = "upi" | "card" | "cod";

const METHODS: Array<{
  value: PaymentMethod;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    value: "upi",
    label: "UPI",
    description: "Pay instantly using any UPI app",
    icon: Smartphone,
  },
  {
    value: "card",
    label: "Credit / Debit Card",
    description: "Visa, Mastercard, Rupay & more",
    icon: CreditCard,
  },
  {
    value: "cod",
    label: "Cash on Delivery",
    description: "Pay with cash when your order arrives",
    icon: Banknote,
  },
];

export default function PaymentPage() {
  const [, params] = useRoute("/restaurants/:id/payment");
  const id = params?.id;
  const restaurant = id ? getRestaurant(id) : undefined;
  const order = useOrder();
  const [, setLocation] = useLocation();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("upi");
  const [submitting, setSubmitting] = useState(false);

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

  if (!restaurant) return <NotFound />;

  const buttonLabel = method === "cod" ? "Place Order" : "Pay Now";
  const formValid =
    fullName.trim().length > 0 &&
    phone.trim().length > 0 &&
    address.trim().length > 0 &&
    lineItems.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValid || submitting) return;
    setSubmitting(true);
    setTimeout(() => {
      setLocation(`/restaurants/${restaurant.id}/confirmation?method=${method}`);
    }, 2000);
  };

  return (
    <div className="min-h-[100dvh] bg-background pb-32">
      <header className="border-b border-border bg-card/60 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-3xl mx-auto px-5 md:px-12 py-4 flex items-center justify-between gap-4">
          <Link href={`/restaurants/${restaurant.id}/order`}>
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 -ml-2 rounded-full"
              disabled={submitting}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to order
            </Button>
          </Link>
          <div className="text-right">
            <div className="text-xs text-muted-foreground">Order from</div>
            <div className="font-semibold text-sm">{restaurant.name}</div>
          </div>
        </div>
      </header>

      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto px-5 md:px-12 pt-8 md:pt-10 space-y-8"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground mb-2">
            Payment Details
          </h1>
          <p className="text-muted-foreground">
            Confirm your order, delivery details, and payment method.
          </p>
        </div>

        {/* Order Summary */}
        <section className="bg-card border border-border rounded-3xl shadow-sm overflow-hidden">
          <div className="px-5 md:px-6 py-4 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">
              Order Summary
            </h2>
          </div>
          {lineItems.length === 0 ? (
            <div className="px-5 md:px-6 py-8 text-center text-muted-foreground">
              Your order is empty.{" "}
              <Link
                href={`/restaurants/${restaurant.id}`}
                className="text-primary font-medium hover:underline"
              >
                Browse the menu
              </Link>
              .
            </div>
          ) : (
            <>
              <ul className="divide-y divide-border">
                {lineItems.map(({ item, qty }) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-4 px-5 md:px-6 py-4"
                  >
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold tabular-nums text-sm">
                      {qty}×
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground truncate">
                        {item.name}
                      </div>
                      <div className="text-xs text-muted-foreground tabular-nums">
                        ${item.price.toFixed(2)} each
                      </div>
                    </div>
                    <div className="shrink-0 font-semibold tabular-nums text-foreground">
                      ${(item.price * qty).toFixed(2)}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-border bg-muted/30 px-5 md:px-6 py-4 flex items-baseline justify-between">
                <span className="font-medium text-muted-foreground">
                  Total payable
                </span>
                <span className="text-2xl font-extrabold text-foreground tabular-nums">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>
            </>
          )}
        </section>

        {/* Delivery Address */}
        <section className="bg-card border border-border rounded-3xl shadow-sm p-5 md:p-6">
          <h2 className="text-lg font-semibold text-foreground mb-5">
            Delivery Address
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jane Doe"
                autoComplete="name"
                required
                disabled={submitting}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 555 123 4567"
                autoComplete="tel"
                required
                disabled={submitting}
                className="h-11"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="address">Delivery Address</Label>
              <Textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street, apartment, city, postal code"
                rows={4}
                required
                disabled={submitting}
                className="resize-none"
              />
            </div>
          </div>
        </section>

        {/* Payment Method */}
        <section className="bg-card border border-border rounded-3xl shadow-sm p-5 md:p-6">
          <h2 className="text-lg font-semibold text-foreground mb-5">
            Payment Method
          </h2>
          <RadioGroup
            value={method}
            onValueChange={(v) => setMethod(v as PaymentMethod)}
            className="grid gap-3"
            disabled={submitting}
          >
            {METHODS.map(({ value, label, description, icon: Icon }) => {
              const selected = method === value;
              return (
                <Label
                  key={value}
                  htmlFor={`pm-${value}`}
                  className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                    selected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/40 hover:bg-primary/5"
                  }`}
                >
                  <div
                    className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                      selected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-foreground">{label}</div>
                    <div className="text-xs text-muted-foreground">
                      {description}
                    </div>
                  </div>
                  <RadioGroupItem
                    value={value}
                    id={`pm-${value}`}
                    className="shrink-0"
                  />
                </Label>
              );
            })}
          </RadioGroup>
        </section>

        {/* Submit bar */}
        <div className="fixed bottom-0 inset-x-0 z-30 px-4 pb-5 pt-3 pointer-events-none">
          <div className="max-w-2xl mx-auto pointer-events-auto">
            <Button
              type="submit"
              disabled={!formValid || submitting}
              className="w-full h-14 rounded-2xl shadow-2xl text-base font-semibold gap-3 px-5"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  {buttonLabel}
                  <span className="ml-auto tabular-nums">
                    ${grandTotal.toFixed(2)}
                  </span>
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
