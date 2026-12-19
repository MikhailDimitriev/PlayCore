import type { Route } from "./+types/root";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import favicon from "~/shared/assets/icons/favicon.png";
import { SITE_DESCRIPTION, SITE_NAME } from "~/shared/config/site";
import { Footer } from "~/widgets/footer";
import { Header } from "~/widgets/header";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Space+Grotesk:wght@500;600;700&display=swap",
  },
];

export const meta: Route.MetaFunction = () => [
  { title: SITE_NAME },
  { name: "description", content: SITE_DESCRIPTION },
  { name: "theme-color", content: "#0e1116" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        <link rel="icon" href={favicon} />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="inline-padding py-16">
      <div className="mx-auto max-w-xl rounded-xl border border-edge bg-surface-raised p-8 text-center">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-phosphor">
          {message}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-frost">
          Page unavailable
        </h1>
        <p className="mt-3 text-mist">{details}</p>
        <a
          href="/"
          className="mt-6 inline-flex min-h-10 items-center justify-center rounded-lg bg-phosphor px-6 py-3 font-display text-sm font-semibold text-surface transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-phosphor"
        >
          Back to catalog
        </a>
      </div>
      {stack && (
        <pre className="mt-6 w-full overflow-x-auto rounded-lg border border-edge bg-surface-raised p-4">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
