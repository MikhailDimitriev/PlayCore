import type { Route } from "./+types/favorites";
import { FavoritesPage } from "~/pages/favorites";
import { createMeta, SITE_NAME, SITE_OG_IMAGE } from "~/shared/config/site";

export const meta: Route.MetaFunction = () =>
  createMeta({
    title: `Favorites — ${SITE_NAME}`,
    description: "Your saved free-to-play games on PlayCore.",
    image: SITE_OG_IMAGE,
    path: "/favorites",
  });

export default FavoritesPage;
