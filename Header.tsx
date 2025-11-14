import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-primary to-accent text-white shadow-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l2.5 4.5L20 9l-5 3 1 6-4-2.5L8 18l1-6-5-3 5.5-1.5L12 3z" />
            </svg>
          </span>
          <span className="font-extrabold tracking-tight text-lg">DreamGuardian AI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link to="/#features" className={cn("text-muted-foreground hover:text-foreground transition-colors")}>Features</Link>
          <Link to="/#how" className={cn("text-muted-foreground hover:text-foreground transition-colors")}>How it works</Link>
          <Link to="/#faq" className={cn("text-muted-foreground hover:text-foreground transition-colors")}>FAQ</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/#download" className="hidden sm:block">
            <Button size="sm" className="shadow-sm">Get the App</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
