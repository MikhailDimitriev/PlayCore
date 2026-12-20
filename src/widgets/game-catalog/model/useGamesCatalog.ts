import { useEffect, useRef } from "react";
import { useNavigation, useRevalidator } from "react-router";

import type { Game } from "~/entities/game";
import { useCatalogParams } from "./useCatalogParams";

type UseGamesCatalogArgs = {
  initialGames: Game[];
  initialError?: string;
};

const PAGE_SIZE = 12;

export const useGamesCatalog = ({ initialGames, initialError = "" }: UseGamesCatalogArgs) => {
  const { params, setPage, reset } = useCatalogParams();
  const navigation = useNavigation();
  const revalidator = useRevalidator();
  const listRef = useRef<HTMLDivElement>(null);

  const pagesCount = Math.ceil(initialGames.length / PAGE_SIZE);
  const currentPage = Math.min(params.page, Math.max(pagesCount, 1));

  useEffect(() => {
    if (params.page !== currentPage) {
      setPage(currentPage, true);
    }
  }, [currentPage, params.page, setPage]);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visibleGames = initialGames.slice(startIndex, startIndex + PAGE_SIZE);
  const isLoading = navigation.state !== "idle" || revalidator.state !== "idle";

  const handlePageChange = (page: number) => {
    setPage(page);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const retry = () => {
    void revalidator.revalidate();
  };

  return {
    currentPage,
    visibleGames,
    pagesCount,
    totalCount: initialGames.length,
    isLoading,
    errorMessage: initialError,
    listRef,
    handlePageChange,
    retry,
    reset,
  };
};
