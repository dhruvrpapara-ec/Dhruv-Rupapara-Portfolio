import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080E1B] px-6 text-white">
      <div className="max-w-md text-center">
        <p className="font-mono-tech text-[#8BB5FF]">Error 404</p>
        <h1 className="mt-3 text-6xl font-bold tracking-tight text-white">Page not found</h1>
        <p className="mt-4 text-sm text-[#DCE7F8]/75">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-[#245BCE] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#467FFF]"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080E1B] px-6 text-white">
      <div className="max-w-md text-center">
        <p className="font-mono-tech text-[#8BB5FF]">Application Error</p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white">
          This page didn&apos;t load
        </h1>
        <p className="mt-3 text-sm text-[#DCE7F8]/75">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-[#245BCE] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#467FFF]"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#467FFF]"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Dhruv D. Rupapara | Leadership, Strategy, Technology & Portfolio" },
      { name: "description", content: "Portfolio of Dhruv D. Rupapara — B.Tech Electronics & Communication Engineering undergraduate at CHARUSAT, Founding Chairperson of IEEE CASS, Chairperson of NSS Task Force, and aspiring management leader." },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "author", content: "Dhruv D. Rupapara" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:site_name", content: "Dhruv D. Rupapara — Portfolio" },
      { property: "og:url", content: "https://portfolio.dhruvrupapara-ec.workers.dev/" },
      { property: "og:title", content: "Dhruv D. Rupapara | Leadership, Strategy, Technology & Portfolio" },
      { property: "og:description", content: "Building Ideas. Leading People. Creating Impact. Leadership, institutional development, engineering, and strategic execution." },
      { property: "og:image", content: "/hero-images/IMGS/DR-Logo.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Dhruv D. Rupapara | Leadership, Strategy, Technology & Portfolio" },
      { name: "twitter:description", content: "Building Ideas. Leading People. Creating Impact. Leadership, institutional development, engineering, and strategic execution." },
      { name: "twitter:image", content: "/hero-images/IMGS/DR-Logo.png" },
    ],
    links: [
      { rel: "canonical", href: "https://portfolio.dhruvrupapara-ec.workers.dev/" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap" },
      { rel: "icon", href: "/hero-images/IMGS/DR-Logo.png" },
      { rel: "apple-touch-icon", href: "/hero-images/IMGS/DR-Logo.png" },
    ],

  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://portfolio.dhruvrupapara-ec.workers.dev/#website",
        url: "https://portfolio.dhruvrupapara-ec.workers.dev/",
        name: "Dhruv D. Rupapara — Portfolio",
        publisher: { "@id": "https://portfolio.dhruvrupapara-ec.workers.dev/#person" },
      },
      {
        "@type": "ProfilePage",
        "@id": "https://portfolio.dhruvrupapara-ec.workers.dev/#profile",
        url: "https://portfolio.dhruvrupapara-ec.workers.dev/",
        name: "Dhruv D. Rupapara | Leadership, Strategy, Technology & Portfolio",
        isPartOf: { "@id": "https://portfolio.dhruvrupapara-ec.workers.dev/#website" },
        mainEntity: { "@id": "https://portfolio.dhruvrupapara-ec.workers.dev/#person" },
      },
      {
        "@type": "Person",
        "@id": "https://portfolio.dhruvrupapara-ec.workers.dev/#person",
        name: "Dhruv D. Rupapara",
        alternateName: ["Dhruv Rupapara"],
        url: "https://portfolio.dhruvrupapara-ec.workers.dev/",
        email: "mailto:dhruvrupapara.ec@gmail.com",
        jobTitle: "B.Tech ECE Student & Institutional Leader",
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: "Charotar University of Science and Technology (CHARUSAT)",
          url: "https://www.charusat.ac.in/",
        },
        sameAs: ["https://linkedin.com/in/dhruv-rupapara"],
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
