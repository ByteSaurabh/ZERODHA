import { useState } from "react";
import EmptyState from "./EmptyState";

const PortfolioSection = () => {
  const [activeTab, setActiveTab] = useState("holdings");

  return (
    <div className="flex-1 overflow-auto pb-16">
      {/* Tabs */}
      <div className="bg-card border-b border-border">
        <div className="flex items-center px-4 py-2 space-x-6">
          <button
            onClick={() => setActiveTab("holdings")}
            className={`text-sm pb-2 border-b-2 transition-colors ${
              activeTab === "holdings"
                ? "text-primary border-primary font-medium"
                : "text-muted-foreground border-transparent"
            }`}
          >
            Holdings
          </button>
          <button
            onClick={() => setActiveTab("positions")}
            className={`text-sm pb-2 border-b-2 transition-colors ${
              activeTab === "positions"
                ? "text-primary border-primary font-medium"
                : "text-muted-foreground border-transparent"
            }`}
          >
            Positions
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === "holdings" ? (
        <EmptyState title="No holdings" description="Buy equities from your watchlist" />
      ) : (
        <EmptyState title="No positions" description="Open a position to see it here" />
      )}
    </div>
  );
};

export default PortfolioSection;
