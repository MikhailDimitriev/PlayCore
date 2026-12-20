import {
  GENRE_OPTIONS,
  PLATFORM_OPTIONS,
  SORT_OPTIONS,
} from "~/entities/game";
import type { GamePlatform, GameSortBy } from "~/entities/game";

export type CatalogParams = {
  sortBy: GameSortBy;
  platform: GamePlatform;
  genre: string;
  search: string;
  page: number;
};

export const DEFAULT_CATALOG_PARAMS: CatalogParams = {
  sortBy: "popularity",
  platform: "all",
  genre: "",
  search: "",
  page: 1,
};

const hasOption = <T extends string>(
  options: ReadonlyArray<{ value: T }>,
  value: string | null,
): value is T => options.some((option) => option.value === value);

export const parseCatalogParams = (params: URLSearchParams): CatalogParams => {
  const sortBy = params.get("sort");
  const platform = params.get("platform");
  const genre = params.get("genre") ?? "";
  const search = params.get("q") ?? "";
  const page = Number(params.get("page") ?? "");

  return {
    sortBy: hasOption(SORT_OPTIONS, sortBy) ? sortBy : DEFAULT_CATALOG_PARAMS.sortBy,
    platform: hasOption(PLATFORM_OPTIONS, platform)
      ? platform
      : DEFAULT_CATALOG_PARAMS.platform,
    genre: hasOption(GENRE_OPTIONS, genre) ? genre : DEFAULT_CATALOG_PARAMS.genre,
    search: search.trim().slice(0, 80),
    page: Number.isInteger(page) && page > 0 ? page : DEFAULT_CATALOG_PARAMS.page,
  };
};

export const toCatalogSearchParams = (params: CatalogParams): URLSearchParams => {
  const nextParams = new URLSearchParams();

  if (params.sortBy !== DEFAULT_CATALOG_PARAMS.sortBy) {
    nextParams.set("sort", params.sortBy);
  }

  if (params.platform !== DEFAULT_CATALOG_PARAMS.platform) {
    nextParams.set("platform", params.platform);
  }

  if (params.genre) {
    nextParams.set("genre", params.genre);
  }

  if (params.search) {
    nextParams.set("q", params.search);
  }

  if (params.page > 1) {
    nextParams.set("page", String(params.page));
  }

  return nextParams;
};
