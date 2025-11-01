import { User, Wallet, Lock, Settings, Link, LogOut, Globe, LifeBuoy, BookOpen, Phone, UserPlus, FileText } from "lucide-react";

const ZCE799Section = () => {
  return (
    <div className="flex-1 overflow-auto pb-16">
      {/* Header */}
      <div className="bg-card px-4 py-6 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-medium">
            SK
          </div>
          <div>
            <div className="font-medium text-foreground">Shubham Kumar Sharma</div>
            <div className="text-sm text-muted-foreground">shubhamkumarsharma2002@gmail.com</div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <button className="text-sm text-primary">Privacy mode</button>
        </div>
        <div className="mt-4 p-3 bg-secondary rounded-lg">
          <p className="text-sm text-foreground">
            Your account setup is complete and ready to transact. Happy investing!
          </p>
        </div>
      </div>

      {/* Account Section */}
      <div className="bg-card mt-2">
        <div className="px-4 py-3 border-b border-border">
          <h3 className="text-sm font-medium text-muted-foreground">Account</h3>
        </div>
        <button className="flex items-center justify-between w-full px-4 py-3 border-b border-border hover:bg-secondary transition-colors">
          <div className="flex items-center gap-3">
            <Wallet className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">Funds</span>
          </div>
        </button>
        <button className="flex items-center justify-between w-full px-4 py-3 border-b border-border hover:bg-secondary transition-colors">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">App Code</span>
          </div>
        </button>
        <button className="flex items-center justify-between w-full px-4 py-3 border-b border-border hover:bg-secondary transition-colors">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">Profile</span>
          </div>
        </button>
        <button className="flex items-center justify-between w-full px-4 py-3 border-b border-border hover:bg-secondary transition-colors">
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">Settings</span>
          </div>
        </button>
        <button className="flex items-center justify-between w-full px-4 py-3 border-b border-border hover:bg-secondary transition-colors">
          <div className="flex items-center gap-3">
            <Link className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">Connected apps</span>
          </div>
        </button>
        <button className="flex items-center justify-between w-full px-4 py-3 border-b border-border hover:bg-secondary transition-colors">
          <div className="flex items-center gap-3">
            <LogOut className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">Logout</span>
          </div>
        </button>
        <button className="flex items-center justify-between w-full px-4 py-3 border-b border-border hover:bg-secondary transition-colors">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-primary" />
            <span className="text-foreground">Console</span>
          </div>
        </button>
        <div className="px-4 py-4 flex flex-wrap gap-4">
          <button className="text-sm text-primary">Portfolio</button>
          <button className="text-sm text-primary">Tradebook</button>
          <button className="text-sm text-primary">P&L</button>
          <button className="text-sm text-primary">Tax P&L</button>
          <button className="text-sm text-primary">Gift stocks</button>
          <button className="text-sm text-primary">Family</button>
          <button className="text-sm text-primary">Downloads</button>
        </div>
      </div>

      {/* Support Section */}
      <div className="bg-card mt-2">
        <div className="px-4 py-3 border-b border-border">
          <h3 className="text-sm font-medium text-muted-foreground">Support</h3>
        </div>
        <button className="flex items-center justify-between w-full px-4 py-3 border-b border-border hover:bg-secondary transition-colors">
          <div className="flex items-center gap-3">
            <LifeBuoy className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">Support portal</span>
          </div>
        </button>
        <button className="flex items-center justify-between w-full px-4 py-3 border-b border-border hover:bg-secondary transition-colors">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">User manual</span>
          </div>
        </button>
        <button className="flex items-center justify-between w-full px-4 py-3 hover:bg-secondary transition-colors">
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">Contact</span>
          </div>
        </button>
      </div>

      {/* Others Section */}
      <div className="bg-card mt-2">
        <div className="px-4 py-3 border-b border-border">
          <h3 className="text-sm font-medium text-muted-foreground">Others</h3>
        </div>
        <button className="flex items-center justify-between w-full px-4 py-3 border-b border-border hover:bg-secondary transition-colors">
          <div className="flex items-center gap-3">
            <UserPlus className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">Invite friends</span>
          </div>
        </button>
        <button className="flex items-center justify-between w-full px-4 py-3 hover:bg-secondary transition-colors">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">Licenses</span>
          </div>
        </button>
      </div>

      {/* Footer */}
      <div className="px-4 py-8 text-center">
        <p className="text-xs text-muted-foreground mb-4">Kite v3 b234</p>
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <FileText className="w-5 h-5" />
          <span className="text-lg font-medium">ZERODHA</span>
        </div>
      </div>
    </div>
  );
};

export default ZCE799Section;
