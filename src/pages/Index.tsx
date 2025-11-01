import { useState } from "react";
import { ShoppingCart, ChevronDown } from "lucide-react";
import IndexTicker from "@/components/IndexTicker";
import BottomNav from "@/components/BottomNav";
import WatchlistSection from "@/components/WatchlistSection";
import OrdersSection from "@/components/OrdersSection";
import PortfolioSection from "@/components/PortfolioSection";
import BidsSection from "@/components/BidsSection";
import ZCE799Section from "@/components/ZCE799Section";
import OverviewDropdown from "@/components/OverviewDropdown";

const Index = () => {
  const [activeTab, setActiveTab] = useState("watchlist");
  const [showOverview, setShowOverview] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case "watchlist":
        return <WatchlistSection />;
      case "orders":
        return <OrdersSection />;
      case "portfolio":
        return <PortfolioSection />;
      case "bids":
        return <BidsSection />;
      case "zce799":
        return <ZCE799Section />;
      default:
        return <WatchlistSection />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto">
      {/* Overview Dropdown */}
      {showOverview && <OverviewDropdown onClose={() => setShowOverview(false)} />}
      
      {/* Top Bar */}
      <div className="bg-card border-b border-border">
        <div className="flex items-center justify-between px-4 py-2">
          <div className="text-xs text-muted-foreground">6:30</div>
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-muted-foreground" />
            <button onClick={() => setShowOverview(true)}>
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>

      {/* Index Ticker */}
      <IndexTicker />

      {/* Main Content */}
      {renderContent()}

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;
