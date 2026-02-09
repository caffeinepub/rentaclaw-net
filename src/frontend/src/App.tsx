import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRouter, RouterProvider, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { InternetIdentityProvider } from './hooks/useInternetIdentity';
import SiteLayout from './components/layout/SiteLayout';
import HomePage from './pages/Home/HomePage';
import ProductSpecPage from './pages/ProductSpec/ProductSpecPage';
import PricingPage from './pages/Pricing/PricingPage';
import MarketingPage from './pages/Marketing/MarketingPage';
import VisualConceptsPage from './pages/VisualConcepts/VisualConceptsPage';
import InstancesListPage from './pages/V0/InstancesListPage';
import InstanceDetailPage from './pages/V0/InstanceDetailPage';

const queryClient = new QueryClient();

// Root route with layout
const rootRoute = createRootRoute({
  component: () => (
    <SiteLayout>
      <Outlet />
    </SiteLayout>
  ),
});

// Define routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const productSpecRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/product-spec',
  component: ProductSpecPage,
});

const pricingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/pricing',
  component: PricingPage,
});

const marketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/marketing',
  component: MarketingPage,
});

const visualConceptsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/visual-concepts',
  component: VisualConceptsPage,
});

const systemRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/system',
  component: InstancesListPage,
});

const instanceDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/system/instance',
  component: InstanceDetailPage,
});

// Create router
const routeTree = rootRoute.addChildren([
  indexRoute,
  productSpecRoute,
  pricingRoute,
  marketingRoute,
  visualConceptsRoute,
  systemRoute,
  instanceDetailRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <InternetIdentityProvider>
        <RouterProvider router={router} />
      </InternetIdentityProvider>
    </QueryClientProvider>
  );
}
