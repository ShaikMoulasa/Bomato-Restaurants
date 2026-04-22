import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import RestaurantPage from "@/pages/restaurant";
import OrderPage from "@/pages/order";
import PaymentPage from "@/pages/payment";
import ConfirmationPage from "@/pages/confirmation";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/restaurants/:id" component={RestaurantPage} />
      <Route path="/restaurants/:id/order" component={OrderPage} />
      <Route path="/restaurants/:id/payment" component={PaymentPage} />
      <Route path="/restaurants/:id/confirmation" component={ConfirmationPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;