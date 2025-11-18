import { Bell, CloudRain, HardDrive, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";

export const TopBar = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-foreground">
          NSG Unified Video Intelligence Platform
        </h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Weather Widget */}
        <div className="flex items-center gap-2 text-sm">
          <CloudRain className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">22°C</span>
        </div>

        {/* Time & Date */}
        <div className="text-sm">
          <div className="font-medium text-foreground">
            {currentTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              second: '2-digit'
            })}
          </div>
          <div className="text-xs text-muted-foreground">
            {currentTime.toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric',
              year: 'numeric'
            })}
          </div>
        </div>

        {/* Storage */}
        <div className="flex items-center gap-2">
          <HardDrive className="h-4 w-4 text-muted-foreground" />
          <div className="text-xs">
            <div className="text-muted-foreground">Storage</div>
            <div className="font-medium text-foreground">2.4TB / 10TB</div>
          </div>
        </div>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-threat text-[10px]">
            3
          </Badge>
        </Button>

        {/* User Profile */}
        <Button variant="ghost" size="icon">
          <User className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
};
