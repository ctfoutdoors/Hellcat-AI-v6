import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import BrandIntelligence from "./pages/BrandIntelligence";
import CompetitorIntelligence from "./pages/CompetitorIntelligence";
import ProductIntelligence from "./pages/ProductIntelligence";
import MarketIntelligence from "./pages/MarketIntelligence";
import CustomerIntelligence from "./pages/CustomerIntelligence";
import ThreatIntelligence from "./pages/ThreatIntelligence";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/brand"} component={BrandIntelligence} />
      <Route path={"/competitor"} component={CompetitorIntelligence} />
      <Route path={"/product"} component={ProductIntelligence} />
      <Route path={"/market"} component={MarketIntelligence} />
      <Route path={"/customer"} component={CustomerIntelligence} />
      <Route path={"/threat"} component={ThreatIntelligence} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
