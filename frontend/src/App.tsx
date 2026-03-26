import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { AppLayout } from './components/layout/AppLayout';
import { SimulatorPage } from './pages/SimulatorPage';
import { StressTestPage } from './pages/StressTestPage';
import { SpecSheetPage } from './pages/SpecSheetPage';
import { SafetyGuardProvider } from './safety/SafetyGuardContext';

const rootRoute = createRootRoute({
  component: () => (
    <SafetyGuardProvider>
      <AppLayout />
    </SafetyGuardProvider>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: SimulatorPage,
});

const simulatorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/simulator',
  component: SimulatorPage,
});

const stressTestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/stress-test',
  component: StressTestPage,
});

const specSheetRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/spec-sheet',
  component: SpecSheetPage,
});

const routeTree = rootRoute.addChildren([indexRoute, simulatorRoute, stressTestRoute, specSheetRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
