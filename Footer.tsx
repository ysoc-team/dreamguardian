export function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} DreamGuardian AI. All rights reserved.</p>
        <div className="flex items-center gap-6 text-sm">
          <a href="#privacy" className="text-muted-foreground hover:text-foreground">Privacy</a>
          <a href="#terms" className="text-muted-foreground hover:text-foreground">Terms</a>
          <a href="#contact" className="text-muted-foreground hover:text-foreground">Contact</a>
        </div>
      </div>
    </footer>
  );
}
