import { create } from "zustand";

import type { GamePlatform, GameSortBy } from "../types";

interface GameFilterStore {
  sortBy: GameSortBy;
  platform: GamePlatform;
  genre: string;
  gamesSortSet: (sortBy: GameSortBy) => void;
  gamesPlatformSet: (platform: GamePlatform) => void;
  gamesGenreSet: (genre: string) => void;
  gamesFiltersReset: () => void;
}

const defaultFilters = {
  sortBy: "popularity" as GameSortBy,
  platform: "all" as GamePlatform,
  genre: "",
};

export const useGameStore = create<GameFilterStore>((set) => ({
  ...defaultFilters,

  gamesSortSet: (sortBy) => {
    set({ sortBy });
  },

  gamesPlatformSet: (platform) => {
    set({ platform });
  },

  gamesGenreSet: (genre) => {
    set({ genre });
  },

  gamesFiltersReset: () => {
    set(defaultFilters);
  },
}));
