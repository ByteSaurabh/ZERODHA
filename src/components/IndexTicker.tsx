import { TrendingDown } from "lucide-react";

const IndexTicker = () => {
  return (
    <div className="bg-card border-b border-border px-4 py-3">
      <div className="flex items-center justify-between text-sm">
        <div className="flex-1">
          <div className="font-medium text-foreground">NIFTY 50</div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-foreground">25,722.10</span>
            <span className="text-negative text-xs">-155.75 (-0.60%)</span>
          </div>
        </div>
        <div className="flex-1 text-right">
          <div className="font-medium text-foreground">NIFTY BANK</div>
          <div className="flex items-center justify-end gap-2 mt-0.5">
            <span className="text-foreground">57,776.35</span>
            <span className="text-negative text-xs">-254.75 (-0.4%)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndexTicker;
