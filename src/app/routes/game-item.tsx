import { data } from "react-router";
import type { Route } from "./+types/game-item";
import { getGameById } from "~/entities/game";
import { GameError, GameItem } from "~/pages/game-item";
import { createMeta, SITE_NAME, SITE_OG_IMAGE } from "~/shared/config/site";

export const loader = async ({ params }: Route.LoaderArgs) => {
  const gameId = Number(params.gameId);

  if (!Number.isInteger(gameId) || gameId <= 0) {
    throw data("Game not found", { status: 404 });
  }

  try {
    const game = await getGameById(gameId);
    return { game };
  } catch {
    throw data("Game not found", { status: 404 });
  }
};

export const meta: Route.MetaFunction = ({ loaderData, location }) => {
  if (!loaderData) {
    return createMeta({
      title: `Game not found — ${SITE_NAME}`,
      description: "The requested game could not be found.",
      image: SITE_OG_IMAGE,
      path: location.pathname,
      type: "website",
    });
  }

  return createMeta({
    title: `${loaderData.game.title} — ${SITE_NAME}`,
    description: loaderData.game.shortDescription,
    image: loaderData.game.thumbnail || SITE_OG_IMAGE,
    path: location.pathname,
    type: "article",
  });
};

export const ErrorBoundary = ({ error }: Route.ErrorBoundaryProps) => (
  <GameError error={error} />
);

const GameItemRoute = ({ loaderData }: Route.ComponentProps) => (
  <GameItem game={loaderData.game} />
);

export default GameItemRoute;
