import type { Game } from "./types";

export const filterGamesBySearch = (games: Game[], query: string): Game[] => {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  if (!normalizedQuery) {
    return games;
  }

  return games.filter((game) =>
    game.title.toLocaleLowerCase().includes(normalizedQuery),
  );
};
