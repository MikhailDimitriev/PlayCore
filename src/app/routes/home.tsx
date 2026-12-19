import type { Route } from "./+types/home";
import { getGames } from "~/entities/game";
import { HomePage } from "~/pages/home";
import { createMeta, SITE_DESCRIPTION, SITE_NAME, SITE_OG_IMAGE } from "~/shared/config/site";

export const loader = async () => {
  try {
    const games = await getGames({ sortBy: "popularity", platform: "all" });
    return { games, initialError: "" };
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
