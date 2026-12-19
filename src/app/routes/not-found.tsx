import type { Route } from "./+types/not-found";
import { NotFoundPage } from "~/pages/not-found";
import { createMeta, SITE_NAME, SITE_OG_IMAGE } from "~/shared/config/site";

export const meta: Route.MetaFunction = ({ location }) =>
  createMeta({
    title: `Page not found — ${SITE_NAME}`,
    description: "The page you were looking for does not exist on PlayCore.",
    image: SITE_OG_IMAGE,
    path: location.pathname,
  });

const NotFoundRoute = () => <NotFoundPage />;

export default NotFoundRoute;
