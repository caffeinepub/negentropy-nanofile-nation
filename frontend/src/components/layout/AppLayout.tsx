import { Outlet, Link, useLocation } from '@tanstack/react-router';
import { EmergencyStopBar } from '@/safety/EmergencyStopBar';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function AppLayout() {
  const location = useLocation();
  const currentPath = location.pathname;

  const getActiveTab = () => {
    if (currentPath === '/stress-test') return 'stress-test';
    if (currentPath === '/spec-sheet') return 'spec-sheet';
    return 'simulator';
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground terminal-bg">
      <EmergencyStopBar />
      <header className="border-b border-primary/30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <img
              src="/assets/generated/negentropy-logo.dim_512x512.png"
              alt="Negentropy Nanofile Nation"
              className="h-10 w-10 object-contain"
            />
            <h1 className="text-xl font-bold tracking-tight text-primary terminal-text">
              NEGENTROPY NANOFILE NATION
            </h1>
          </div>
          <nav className="hidden md:block">
            <Tabs value={getActiveTab()} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-muted/20">
                <TabsTrigger value="simulator" asChild>
                  <Link to="/simulator" className="terminal-text">
                    SIMULATOR
                  </Link>
                </TabsTrigger>
                <TabsTrigger value="stress-test" asChild>
                  <Link to="/stress-test" className="terminal-text">
                    STRESS TEST
                  </Link>
                </TabsTrigger>
                <TabsTrigger value="spec-sheet" asChild>
                  <Link to="/spec-sheet" className="terminal-text">
                    SPEC SHEET
                  </Link>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </nav>
        </div>
        <nav className="md:hidden border-t border-primary/30">
          <Tabs value={getActiveTab()} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-muted/20 rounded-none h-12">
              <TabsTrigger value="simulator" asChild className="text-xs">
                <Link to="/simulator" className="terminal-text">
                  SIM
                </Link>
              </TabsTrigger>
              <TabsTrigger value="stress-test" asChild className="text-xs">
                <Link to="/stress-test" className="terminal-text">
                  STRESS
                </Link>
              </TabsTrigger>
              <TabsTrigger value="spec-sheet" asChild className="text-xs">
                <Link to="/spec-sheet" className="terminal-text">
                  SPEC
                </Link>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </nav>
      </header>
      <main className="flex-1 container px-4 py-6">
        <Outlet />
      </main>
      <footer className="border-t border-primary/30 py-4 text-center text-sm text-muted-foreground terminal-text">
        <p>
          © {new Date().getFullYear()} Built with ❤️ using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'negentropy-nanofile-nation'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
