export const toFavoritesSummary = (count: number): string =>
  `${count} saved ${count === 1 ? "game" : "games"}`;
