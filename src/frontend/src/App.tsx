import { Toaster } from "@/components/ui/sonner";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Layout from "./components/Layout";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import FAQPage from "./pages/FAQPage";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import SuburbPage from "./pages/suburbs/SuburbPage";
import { SUBURBS } from "./pages/suburbs/suburbData";

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Layout />
      <Toaster richColors position="top-right" />
    </>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: ServicesPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});

const faqRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/faq",
  component: FAQPage,
});

// Suburb routes — one dynamic route handles all suburb slugs
const suburbRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/$slug",
  component: function SuburbRouteComponent() {
    const { slug } = suburbRoute.useParams();
    const suburb = SUBURBS.find((s) => s.slug === slug);
    if (!suburb) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center py-20">
            <h1 className="font-display text-2xl font-bold text-gray-900 mb-4">
              Suburb Not Found
            </h1>
            <p className="text-gray-600 mb-6">
              We couldn't find a page for that suburb. Please check the URL or
              browse our service areas.
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
            >
              Back to Home
            </a>
          </div>
        </div>
      );
    }
    return <SuburbPage suburb={suburb} />;
  },
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  servicesRoute,
  aboutRoute,
  contactRoute,
  faqRoute,
  suburbRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
