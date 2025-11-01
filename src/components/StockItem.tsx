interface StockItemProps {
  symbol: string;
  exchange: string;
  price: string;
  change: string;
  changePercent: string;
  isPositive: boolean;
}

const StockItem = ({ symbol, exchange, price, change, changePercent, isPositive }: StockItemProps) => {
  return (
    <div className="flex items-center justify-between py-3 px-4 border-b border-border bg-card">
      <div>
        <div className="font-medium text-foreground">{symbol}</div>
        <div className="text-xs text-muted-foreground">{exchange}</div>
      </div>
      <div className="text-right">
        <div className="font-medium text-foreground">{price}</div>
        <div className={`text-xs ${isPositive ? "text-positive" : "text-negative"}`}>
          {change} ({changePercent})
        </div>
      </div>
    </div>
  );
};

export default StockItem;
