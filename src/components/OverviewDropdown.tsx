import { X } from "lucide-react";

interface OverviewDropdownProps {
  onClose: () => void;
}

const OverviewDropdown = ({ onClose }: OverviewDropdownProps) => {
  return (
    <div className="fixed inset-0 bg-background z-50 overflow-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-border">
        <h2 className="text-xl font-medium text-foreground">Overview</h2>
        <button onClick={onClose} className="p-1">
          <X className="w-6 h-6 text-muted-foreground" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Indices */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* NIFTY 50 */}
          <div>
            <div className="text-sm text-muted-foreground mb-1">NIFTY 50</div>
            <div className="text-2xl font-medium text-foreground mb-1">25,722.10</div>
            <div className="text-sm text-destructive mb-2">-155.75 -0.60%</div>
            <svg className="w-full h-16" viewBox="0 0 200 60" preserveAspectRatio="none">
              <polyline
                fill="none"
                stroke="#4285F4"
                strokeWidth="2"
                points="0,45 10,42 20,48 30,40 40,38 50,42 60,35 70,32 80,35 90,30 100,28 110,32 120,25 130,22 140,28 150,20 160,18 170,22 180,15 190,12 200,10"
              />
            </svg>
          </div>

          {/* NIFTY BANK */}
          <div>
            <div className="text-sm text-muted-foreground mb-1">NIFTY BANK</div>
            <div className="text-2xl font-medium text-foreground mb-1">57,776.35</div>
            <div className="text-sm text-destructive mb-2">-254.75 -0.43%</div>
            <svg className="w-full h-16" viewBox="0 0 200 60" preserveAspectRatio="none">
              <polyline
                fill="none"
                stroke="#4285F4"
                strokeWidth="2"
                points="0,48 10,45 20,50 30,42 40,40 50,45 60,38 70,35 80,38 90,33 100,30 110,35 120,28 130,25 140,30 150,23 160,20 170,25 180,18 190,15 200,12"
              />
            </svg>
          </div>
        </div>

        <div className="text-xs text-muted-foreground mb-6">* Charts indicate 52 weeks trend</div>

        {/* Funds */}
        <div className="border-t border-border pt-4">
          <div className="text-base font-medium text-foreground mb-2">Funds</div>
          <div className="text-2xl font-medium text-foreground">₹0.00</div>
        </div>
      </div>
    </div>
  );
};

export default OverviewDropdown;
