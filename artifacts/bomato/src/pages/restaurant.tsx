import { useEffect } from "react";
import { useRoute, Link, useLocation } from "wouter";
import { ArrowLeft, Star, MapPin, ChefHat, Plus, Minus, ShoppingBag } from "lucide-react";
import { getRestaurant, type MenuItem, type Restaurant } from "@/lib/mock-data";
import {
  setRestaurant,
  setQuantity,
  useItemQuantity,
  useOrder,
  totalCount,
} from "@/lib/order-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import NotFound from "@/pages/not-found";

function MenuRow({ item }: { item: MenuItem }) {
  const count = useItemQuantity(item.id);
  const open = count > 0;

  return (
    <div
      className={`group flex items-start justify-between gap-6 p-5 rounded-2xl border transition-all ${
        open
          ? "border-primary/40 bg-primary/5"
          : "border-border bg-card hover:border-primary/30 hover:bg-primary/5 cursor-pointer"
      }`}
      onClick={() => {
        if (count === 0) setQuantity(item.id, 1);
      }}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-4 mb-1">
          <h4 className="text-lg font-semibold text-foreground leading-tight">
            {item.name}
          </h4>
          <span className="font-semibold text-foreground shrink-0">
            ${item.price.toFixed(2)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {item.description}
        </p>
      </div>

      <div className="shrink-0 self-center" onClick={(e) => e.stopPropagation()}>
        {open ? (
          <div className="flex items-center gap-2 bg-background border border-border rounded-full p-1 shadow-sm">
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary"
              onClick={() => setQuantity(item.id, count - 1)}
              aria-label={`Decrease ${item.name}`}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-6 text-center font-semibold tabular-nums">
              {count}
            </span>
            <Button
              type="button"
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={() => setQuantity(item.id, count + 1)}
              aria-label={`Increase ${item.name}`}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-10 w-10 rounded-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={(e) => {
              e.stopPropagation();
              setQuantity(item.id, 1);
            }}
            aria-label={`Add ${item.name}`}
          >
            <Plus className="h-5 w-5" />
          </Button>
        )}
      </div>
    </div>
  );
}

function ViewOrderBar({ restaurant }: { restaurant: Restaurant }) {
  const order = useOrder();
  const [, setLocation] = useLocation();
  const count = totalCount(order.quantities);

  if (count === 0) return null;

  const subtotal = restaurant.menu.reduce((sum, item) => {
    const qty = order.quantities[item.id] ?? 0;
    return sum + qty * item.price;
  }, 0);

  return (
    <div className="fixed bottom-0 inset-x-0 z-30 px-4 pb-5 pt-3 pointer-events-none">
      <div className="max-w-2xl mx-auto pointer-events-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
        <Button
          className="w-full h-14 rounded-2xl shadow-2xl text-base font-semibold gap-3 px-5"
          onClick={() => setLocation(`/restaurants/${restaurant.id}/order`)}
        >
          <span className="flex items-center justify-center min-w-7 h-7 rounded-full bg-white/25 text-sm tabular-nums px-2">
            {count}
          </span>
          <span className="flex-1 flex items-center gap-2 justify-center">
            <ShoppingBag className="h-5 w-5" />
            View Order
          </span>
          <span className="tabular-nums">${subtotal.toFixed(2)}</span>
        </Button>
      </div>
    </div>
  );
}

export default function RestaurantPage() {
  const [, params] = useRoute("/restaurants/:id");
  const id = params?.id;
  const restaurant = id ? getRestaurant(id) : undefined;

  useEffect(() => {
    if (id) setRestaurant(id);
  }, [id]);

  if (!restaurant) return <NotFound />;

  return (
    <div className="min-h-[100dvh] bg-background pb-32">
      {/* Banner */}
      <div className="relative h-[42vh] min-h-[320px] w-full overflow-hidden bg-muted">
        <img
          src={restaurant.image}
          alt={`${restaurant.name} exterior or interior`}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-background" />

        <div className="absolute top-6 left-6 right-6 z-10 flex items-center justify-between">
          <Link href="/">
            <Button
              variant="secondary"
              className="rounded-full bg-background/90 backdrop-blur-md hover:bg-background shadow-sm gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <div className="flex items-center gap-2 bg-background/90 backdrop-blur-md px-3 py-2 rounded-full shadow-sm">
            <ChefHat className="w-4 h-4 text-primary" />
            <span className="font-bold text-sm">Bomato</span>
          </div>
        </div>
      </div>

      {/* Header info */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 -mt-24 relative z-10">
        <div className="bg-card border border-border rounded-3xl p-8 shadow-xl">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
              {restaurant.name}
            </h1>
            <div className="flex items-center gap-2 bg-yellow-50 dark:bg-yellow-500/10 px-3 py-1.5 rounded-full">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold text-sm">{restaurant.rating}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-5">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              <span>{restaurant.location}</span>
            </div>
            <span className="font-medium text-foreground bg-muted px-2.5 py-1 rounded-lg">
              {restaurant.price}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {restaurant.cuisines.map((cuisine) => (
              <Badge
                key={cuisine}
                variant="secondary"
                className="bg-secondary/60 hover:bg-secondary text-secondary-foreground rounded-lg px-2.5 py-1 text-xs font-medium"
              >
                {cuisine}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Menu */}
      <main className="max-w-4xl mx-auto px-6 md:px-12 mt-12">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            Menu
          </h2>
          <span className="text-sm text-muted-foreground">
            {restaurant.menu.length} items
          </span>
        </div>

        <div className="space-y-3">
          {restaurant.menu.map((item) => (
            <MenuRow key={item.id} item={item} />
          ))}
        </div>
      </main>

      <ViewOrderBar restaurant={restaurant} />
    </div>
  );
}
