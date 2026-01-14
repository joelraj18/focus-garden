import { Link, useLocation } from "wouter";
import { Home, Trophy, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Home, label: "Focus" },
    { href: "/field", icon: Trophy, label: "Field" },
    { href: "/stats", icon: BarChart2, label: "Stats" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 p-4 pb-6 glass-panel border-t border-border/40 rounded-t-3xl md:relative md:p-0 md:bg-transparent md:border-none md:shadow-none md:rounded-none">
      <div className="flex justify-around items-center max-w-md mx-auto md:flex-col md:gap-8 md:items-start md:h-full">
        {navItems.map((item) => {
          const isActive = location === item.href;
          const Icon = item.icon;
          
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 md:flex-row md:gap-4 md:w-full md:px-4 md:py-3 cursor-pointer group",
                  isActive
                    ? "text-primary bg-primary/10 scale-110 md:scale-100"
                    : "text-muted-foreground hover:text-foreground hover:bg-black/5"
                )}
              >
                <Icon
                  size={24}
                  className={cn(
                    "transition-transform duration-300",
                    isActive && "md:scale-110",
                    !isActive && "group-hover:scale-110"
                  )}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span className={cn("text-xs font-medium md:text-base", isActive && "font-bold")}>
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
