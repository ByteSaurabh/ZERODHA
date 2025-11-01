import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import StockItem from "./StockItem";
import EmptyState from "./EmptyState";

const WatchlistSection = () => {
  const [activeWatchlist, setActiveWatchlist] = useState(1);

  const watchlist1Stocks = [
    { symbol: "HDFCBANK", exchange: "BSE", price: "987.65", change: "-10.45", changePercent: "-1.04%", isPositive: false },
    { symbol: "INFY", exchange: "NSE", price: "1,482.30", change: "-11.50", changePercent: "-0.76%", isPositive: false },
    { symbol: "TCS", exchange: "BSE", price: "3,057.80", change: "+22.25", changePercent: "+0.73%", isPositive: true },
    { symbol: "ONGC", exchange: "NSE", price: "255.37", change: "+0.84", changePercent: "+0.33%", isPositive: true },
    { symbol: "HINDUNILVR", exchange: "BSE", price: "2,466.65", change: "-2.95", changePercent: "-0.11%", isPositive: false },
    { symbol: "GOLDBEES", exchange: "NSE", price: "100.02", change: "+0.34", changePercent: "+0.34%", isPositive: true },
  ];

  return (
    <div className="flex-1 overflow-auto pb-16">
      {/* Watchlist Tabs */}
      <div className="bg-card border-b border-border overflow-x-auto">
        <div className="flex items-center px-4 py-2 space-x-4">
          {[1, 2, 3, 4, 5, 6, 7].map((num) => (
            <button
              key={num}
              onClick={() => setActiveWatchlist(num)}
              className={`text-sm whitespace-nowrap pb-2 border-b-2 transition-colors ${
                activeWatchlist === num
                  ? "text-primary border-primary font-medium"
                  : "text-muted-foreground border-transparent"
              }`}
            >
              Watchlist {num}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-card px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2 bg-secondary rounded-lg px-3 py-2">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search & add"
            className="flex-1 bg-transparent text-sm outline-none text-foreground placeholder:text-muted-foreground"
          />
          <span className="text-xs text-muted-foreground">6/100</span>
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
        </div>
      </div>

      {/* Stock List */}
      {activeWatchlist === 1 ? (
        <div>
          {watchlist1Stocks.map((stock, index) => (
            <StockItem key={index} {...stock} />
          ))}
        </div>
      ) : (
        <EmptyState title="Nothing here" description="Add stocks to this watchlist" />
      )}
    </div>
  );
};

export default WatchlistSection;
