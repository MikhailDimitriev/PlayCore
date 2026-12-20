import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";

import { toCatalogSearchParams } from "./catalogParams";
import type { CatalogParams } from "./catalogParams";
import { parseCatalogParams } from "./catalogParams";
import type { GamePlatform, GameSortBy } from "~/entities/game";

type UpdateOptions = {
  replace?: boolean;
};

export const useCatalogParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const params = useMemo(
    () => parseCatalogParams(new URLSearchParams(searchParams)),
    [searchParams],
  );

  const update = useCallback(
    (patch: Partial<CatalogParams>, options: UpdateOptions = {}) => {
      const nextParams = toCatalogSearchParams({ ...params, ...patch });
      setSearchParams(nextParams, { replace: options.replace ?? true });
    },
    [params, setSearchParams],
  );

  const setSortBy = useCallback(
    (sortBy: GameSortBy) => {
      update({ sortBy, page: 1 });
    },
    [update],
  );

  const setPlatform = useCallback(
    (platform: GamePlatform) => {
      update({ platform, page: 1 });
    },
    [update],
  );

  const setGenre = useCallback(
    (genre: string) => {
      update({ genre, page: 1 });
    },
    [update],
  );

  const setSearch = useCallback(
    (search: string) => {
      update({ search, page: 1 });
    },
    [update],
  );

  const setPage = useCallback(
    (page: number, replace = false) => {
      update({ page }, { replace });
    },
    [update],
  );

  const reset = useCallback(() => {
    setSearchParams(new URLSearchParams(), { replace: true });
  }, [setSearchParams]);

  return { params, setSortBy, setPlatform, setGenre, setSearch, setPage, reset };
};
