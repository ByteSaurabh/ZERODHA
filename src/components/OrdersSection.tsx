import { useState } from "react";
import { Search, SlidersHorizontal, BookOpen } from "lucide-react";
import EmptyState from "./EmptyState";

const OrdersSection = () => {
  const [activeTab, setActiveTab] = useState("open");

  const tabs = ["Open", "Executed", "GTT", "Baskets", "SIPs", "Alerts"];

  const getEmptyStateMessage = () => {
    switch (activeTab) {
      case "open":
        return { title: "No pending orders", description: "Place an order from your watchlist" };
      case "executed":
        return { title: "No executed orders", description: "Your executed orders will appear here" };
      case "gtt":
        return { title: "No GTTs", description: "Create GTT from watchlist" };
      case "baskets":
        return { title: "No baskets", description: "Create a basket to group orders" };
      case "sips":
        return { title: "No SIPs", description: "Set up systematic investment plans" };
      case "alerts":
        return { title: "No alerts", description: "Create price alerts for stocks" };
      default:
        return { title: "Nothing here" };
    }
  };

  return (
    <div className="flex-1 overflow-auto pb-16">
      {/* Tabs */}
      <div className="bg-card border-b border-border overflow-x-auto">
        <div className="flex items-center px-4 py-2 space-x-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`text-sm whitespace-nowrap pb-2 border-b-2 transition-colors ${
                activeTab === tab.toLowerCase()
                  ? "text-primary border-primary font-medium"
                  : "text-muted-foreground border-transparent"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Search and Tradebook */}
      <div className="bg-card px-4 py-3 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-muted-foreground" />
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
        </div>
        <button className="flex items-center gap-1 text-sm text-primary">
          <BookOpen className="w-4 h-4" />
          <span>Tradebook</span>
        </button>
      </div>

      {/* Content */}
      <EmptyState {...getEmptyStateMessage()} />
    </div>
  );
};

export default OrdersSection;
