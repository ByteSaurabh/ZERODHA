import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import EmptyState from "./EmptyState";

const BidsSection = () => {
  const [activeTab, setActiveTab] = useState("ipo");
  const [ipoTab, setIpoTab] = useState("ongoing");

  const ipoData = [
    {
      company: "Studds Accessories",
      symbol: "STUDDS",
      priceRange: "₹557 - ₹585",
      dates: "30th Oct - 3rd Nov",
      status: "ongoing",
    },
    {
      company: "Lenskart Solutions",
      symbol: "LENSKART",
      priceRange: "₹382 - ₹402",
      dates: "31st Oct - 4th Nov",
      status: "ongoing",
    },
    {
      company: "Midwest",
      symbol: "MIDWESTLTD",
      priceRange: "₹1014 - ₹1065",
      dates: "15th - 17th Oct",
      status: "closed",
    },
    {
      company: "Orkla India",
      symbol: "ORKLAINDIA",
      priceRange: "₹695 - ₹730",
      dates: "29th - 31st Oct",
      status: "closed",
    },
    {
      company: "Jayesh Logistics",
      symbol: "JAYESH",
      badge: "SME",
      priceRange: "₹116 - ₹122",
      dates: "27th - 29th Oct",
      status: "closed",
    },
    {
      company: "Game Changers Texfab",
      symbol: "TRADEUNO",
      badge: "SME",
      priceRange: "₹96 - ₹102",
      dates: "28th - 30th Oct",
      status: "closed",
    },
    {
      company: "Safecure Services",
      symbol: "SAFECURE",
      badge: "SME",
      priceRange: "₹102",
      dates: "29th - 31st Oct",
      status: "closed",
    },
  ];

  const ongoingIpos = ipoData.filter((ipo) => ipo.status === "ongoing");
  const closedIpos = ipoData.filter((ipo) => ipo.status === "closed");

  return (
    <div className="flex-1 overflow-auto pb-16">
      {/* Main Tabs */}
      <div className="bg-card border-b border-border">
        <div className="flex items-center px-4 py-2 space-x-6">
          <button
            onClick={() => setActiveTab("ipo")}
            className={`text-sm pb-2 border-b-2 transition-colors ${
              activeTab === "ipo"
                ? "text-primary border-primary font-medium"
                : "text-muted-foreground border-transparent"
            }`}
          >
            IPO
            <span className="ml-1 bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 text-xs">
              2
            </span>
          </button>
          <button
            onClick={() => setActiveTab("govt")}
            className={`text-sm pb-2 border-b-2 transition-colors ${
              activeTab === "govt"
                ? "text-primary border-primary font-medium"
                : "text-muted-foreground border-transparent"
            }`}
          >
            Govt. securities
          </button>
          <button
            onClick={() => setActiveTab("auctions")}
            className={`text-sm pb-2 border-b-2 transition-colors ${
              activeTab === "auctions"
                ? "text-primary border-primary font-medium"
                : "text-muted-foreground border-transparent"
            }`}
          >
            Auctions
          </button>
        </div>
      </div>

      {activeTab === "ipo" && (
        <>
          {/* Search Bar */}
          <div className="bg-card px-4 py-3 border-b border-border">
            <div className="flex items-center gap-2 bg-secondary rounded-lg px-3 py-2">
              <Search className="w-4 h-4 text-muted-foreground" />
              <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>

          {/* IPO Sub-tabs */}
          <div className="bg-secondary px-4 py-2">
            <div className="flex items-center space-x-6">
              <button
                onClick={() => setIpoTab("ongoing")}
                className={`text-sm pb-1 transition-colors ${
                  ipoTab === "ongoing" ? "text-primary font-medium" : "text-muted-foreground"
                }`}
              >
                Ongoing
              </button>
              <button
                onClick={() => setIpoTab("applied")}
                className={`text-sm pb-1 transition-colors ${
                  ipoTab === "applied" ? "text-primary font-medium" : "text-muted-foreground"
                }`}
              >
                Applied
              </button>
              <button
                onClick={() => setIpoTab("upcoming")}
                className={`text-sm pb-1 transition-colors ${
                  ipoTab === "upcoming" ? "text-primary font-medium" : "text-muted-foreground"
                }`}
              >
                Upcoming
              </button>
            </div>
          </div>

          {/* IPO List */}
          <div>
            {ipoTab === "ongoing" &&
              ongoingIpos.map((ipo, index) => (
                <div key={index} className="bg-card border-b border-border px-4 py-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-xs text-muted-foreground">{ipo.company}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-foreground mb-1">{ipo.symbol}</div>
                      <div className="text-sm text-muted-foreground">{ipo.priceRange}</div>
                    </div>
                    <div className="text-right">
                      <button className="bg-primary text-primary-foreground px-4 py-1.5 rounded text-sm font-medium mb-1">
                        Apply
                      </button>
                      <div className="text-xs text-muted-foreground">{ipo.dates}</div>
                    </div>
                  </div>
                </div>
              ))}

            {ipoTab === "ongoing" &&
              closedIpos.map((ipo, index) => (
                <div key={index} className="bg-card border-b border-border px-4 py-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-xs text-muted-foreground">{ipo.company}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-foreground">{ipo.symbol}</span>
                        {ipo.badge && (
                          <span className="bg-secondary text-muted-foreground px-2 py-0.5 rounded text-xs">
                            {ipo.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">{ipo.priceRange}</div>
                    </div>
                    <div className="text-right">
                      <div className="bg-secondary text-muted-foreground px-3 py-1.5 rounded text-sm font-medium mb-1">
                        CLOSED
                      </div>
                      <div className="text-xs text-muted-foreground">{ipo.dates}</div>
                    </div>
                  </div>
                </div>
              ))}

            {ipoTab === "applied" && (
              <EmptyState title="No applications" description="Your IPO applications will appear here" />
            )}

            {ipoTab === "upcoming" && (
              <EmptyState title="No upcoming IPOs" description="Check back later for new IPOs" />
            )}
          </div>
        </>
      )}

      {activeTab === "govt" && (
        <EmptyState
          title="No securities available for bidding"
          description="Government securities will appear here"
        />
      )}

      {activeTab === "auctions" && (
        <EmptyState title="No stock for auctions" description="Auction stocks will appear here" />
      )}
    </div>
  );
};

export default BidsSection;
