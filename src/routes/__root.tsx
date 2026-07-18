import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";



import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { ThemeProvider } from "../components/site/ThemeProvider";
import { SplashIntro } from "../components/site/SplashIntro";
import { BackToTop } from "../components/site/BackToTop";
import { PageTransition } from "../components/site/PageTransition";
import { useSplashDone } from "../lib/splash-gate";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-lg text-center">
        <p className="font-display text-[8rem] leading-none text-accent">404</p>
        <h2 className="mt-4 font-display text-3xl">Nothing lives here.</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you're looking for has been moved, renamed, or never existed.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block accent-underline text-sm uppercase tracking-[0.2em]"
        >
          Return home →
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-lg text-center">
        <p className="font-display text-6xl text-accent">Interrupted.</p>
        <p className="mt-4 text-sm text-muted-foreground">
          Something broke while rendering this page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-foreground px-5 py-2 text-sm text-background transition-opacity hover:opacity-90"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-full border border-border px-5 py-2 text-sm"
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
      { title: "Ramanathan S. — Software Engineer & Creative Developer" },
      {
        name: "description",
        content:
          "High-end personal portfolio of Ramanathan S. — software engineer and creative developer crafting minimal, precisely engineered digital experiences.",
      },
      { name: "author", content: "Ramanathan S." },
      { name: "theme-color", content: "#0a0a0a" },
      {
        property: "og:title",
        content: "Ramanathan S. — Software Engineer & Creative Developer",
      },
      {
        property: "og:description",
        content:
          "Portfolio of Ramanathan S. — minimal luxury design meets robust engineering.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Ramanathan S." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Ramanathan S. — Software Engineer & Creative Developer" },
      { name: "twitter:title", content: "Ramanathan S. — Software Engineer & Creative Developer" },
      { name: "description", content: "This application is an interactive personal portfolio website for a Software Engineer & Creative Developer." },
      { property: "og:description", content: "This application is an interactive personal portfolio website for a Software Engineer & Creative Developer." },
      { name: "twitter:description", content: "This application is an interactive personal portfolio website for a Software Engineer & Creative Developer." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/a76403c1-7540-4728-aa95-92f427005e42/id-preview-77d79e35--8dbd7f21-5416-40f2-808e-ef7a39e7e6c1.lovable.app-1782972382160.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/a76403c1-7540-4728-aa95-92f427005e42/id-preview-77d79e35--8dbd7f21-5416-40f2-808e-ef7a39e7e6c1.lovable.app-1782972382160.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&family=Rubik+Spray+Paint&family=Rubik+Wet+Paint&family=Bungee+Shade&family=Permanent+Marker&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          // Prevent theme flash: apply stored/preferred theme before hydration
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(!t){t='light';}var r=document.documentElement;if(t==='dark'){r.classList.add('dark');}else{r.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased">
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
      <ThemeProvider>
        <SplashIntro />
        <Nav />
        <MainGate>
          <main className="min-h-screen">
            <PageTransition>
              <Outlet />
            </PageTransition>
          </main>
          <Footer />
        </MainGate>
        <BackToTop />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

function MainGate({ children }: { children: ReactNode }) {
  const done = useSplashDone();
  return (
    <div
      style={{
        visibility: done ? "visible" : "hidden",
        pointerEvents: done ? "auto" : "none",
      }}
    >
      {done ? children : null}
    </div>
  );
}
