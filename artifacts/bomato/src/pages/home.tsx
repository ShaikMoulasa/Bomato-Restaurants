import React, { useState, useMemo } from "react";
import { Search, Star, MapPin, ChefHat } from "lucide-react";
import { restaurants } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const filteredRestaurants = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return restaurants;
    
    return restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(query) ||
        r.cuisines.some((c) => c.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  const handleOrder = (name: string) => {
    toast({
      title: "Order Started",
      description: `Starting your order from ${name}...`,
    });
  };

  return (
    <div className="min-h-[100dvh] bg-background">
      {/* Header / Hero Section */}
      <header className="bg-primary pt-12 pb-24 px-6 md:px-12 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute top-12 -left-12 w-64 h-64 bg-black/5 rounded-full blur-2xl"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6">
              <ChefHat className="w-7 h-7 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Bomato</h1>
          </div>
          
          <h2 className="text-2xl md:text-3xl font-medium text-white/90 mb-10 max-w-2xl">
            Discover the best restaurants in your city.
          </h2>

          <div className="w-full max-w-2xl relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
              <Search className="w-6 h-6" />
            </div>
            <Input
              type="text"
              placeholder="Search by restaurant name or cuisine..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-6 py-8 text-lg rounded-2xl bg-white border-0 shadow-xl focus-visible:ring-4 focus-visible:ring-primary/20 text-foreground placeholder:text-muted-foreground transition-all"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 md:px-12 -mt-12 pb-24 relative z-20">
        {filteredRestaurants.length === 0 ? (
          <div className="bg-card rounded-3xl p-12 text-center shadow-sm border border-border">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No restaurants found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms.</p>
            <Button 
              variant="outline" 
              className="mt-6 rounded-xl"
              onClick={() => setSearchQuery("")}
            >
              Clear Search
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRestaurants.map((restaurant, index) => (
              <div
                key={restaurant.id}
                className="group bg-card rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border flex flex-col animate-in fade-in slide-in-from-bottom-8 fill-mode-both"
                style={{ animationDelay: `${index * 50}ms`, animationDuration: '500ms' }}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-muted">
                  <img
                    src={restaurant.image}
                    alt={`${restaurant.name} exterior or interior`}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-sm">{restaurant.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2 gap-4">
                    <h3 className="text-xl font-bold text-foreground leading-tight line-clamp-1">
                      {restaurant.name}
                    </h3>
                    <span className="font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-lg text-sm shrink-0">
                      {restaurant.price}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-4">
                    <MapPin className="w-4 h-4" />
                    <span className="line-clamp-1">{restaurant.location}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {restaurant.cuisines.map((cuisine) => (
                      <Badge 
                        key={cuisine} 
                        variant="secondary"
                        className="bg-secondary/60 hover:bg-secondary text-secondary-foreground rounded-lg px-2.5 py-0.5 text-xs font-medium"
                      >
                        {cuisine}
                      </Badge>
                    ))}
                  </div>

                  {/* Spacer to push button to bottom if content heights differ */}
                  <div className="flex-grow" />

                  <Button 
                    className="w-full rounded-xl py-6 text-base font-semibold group/btn overflow-hidden relative"
                    onClick={() => handleOrder(restaurant.name)}
                  >
                    <span className="relative z-10">Order Now</span>
                    <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300 ease-in-out" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}