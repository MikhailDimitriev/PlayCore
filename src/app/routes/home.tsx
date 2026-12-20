import type { Route } from "./+types/home";
import { filterGamesBySearch, getGames } from "~/entities/game";
import { HomePage } from "~/pages/home";
import { parseCatalogParams } from "~/widgets/game-catalog";
import { createMeta, SITE_DESCRIPTION, SITE_NAME, SITE_OG_IMAGE } from "~/shared/config/site";

export const loader = async ({ request }: Route.LoaderArgs) => {
  const { sortBy, platform, genre, search } = parseCatalogParams(
    new URL(request.url).searchParams,
  );

  try {
    const games = await getGames({
      sortBy,
      platform,
      category: genre || undefined,
    });

    return {
      games: filterGamesBySearch(games, search),
      initialError: "",
    };
  } catch {
    return {
      games: [],
      initialError: "Something went wrong while loading games. Please try again.",
    };
  }
};

export const meta: Route.MetaFunction = () =>
  createMeta({
    title: `${SITE_NAME} — Free-to-play game catalog`,
    description: SITE_DESCRIPTION,
    image: SITE_OG_IMAGE,
    path: "/",
  });

const HomeRoute = ({ loaderData }: Route.ComponentProps) => (
  <HomePage initialGames={loaderData.games} initialError={loaderData.initialError} />
);

export default HomeRoute;
