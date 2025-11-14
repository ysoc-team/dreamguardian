import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Home, BookText, LineChart, Users, Settings } from "lucide-react";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/guidance", label: "Guidance", icon: BookText },
  { to: "/history", label: "History", icon: LineChart },
  { to: "/caregiver", label: "Caregiver", icon: Users },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <ul className="mx-auto grid max-w-xl grid-cols-5 gap-1 px-2 py-2">
        {items.map((it) => {
          const active = pathname === it.to;
          const Icon = it.icon;
          return (
            <li key={it.to} className="flex items-center justify-center">
              <Link
                to={it.to}
                className={cn(
                  "group inline-flex flex-col items-center justify-center rounded-lg px-2 py-1.5 text-[11px] font-medium",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
                aria-current={active ? "page" : undefined}
              >
                <span
                  className={cn(
                    "mb-1 inline-flex h-9 w-9 items-center justify-center rounded-full transition",
                    active
                      ? "bg-gradient-to-br from-primary/40 to-accent/40 text-foreground shadow-[0_0_18px_hsla(var(--primary-glow)/0.6)]"
                      : "bg-secondary text-muted-foreground",
                  )}
                >
                  <Icon className={cn("h-4 w-4", active && "scale-110 transition-transform")} />
                </span>
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
