import { useEffect, useRef, useState } from "react";
import { getGames, useGameStore } from "~/entities/game";
import type { Game } from "~/entities/game";

type UseGamesCatalogArgs = {
  initialGames: Game[];
  initialError?: string;
};

export const useGamesCatalog = ({ initialGames, initialError = "" }: UseGamesCatalogArgs) => {
  const { sortBy, platform, genre } = useGameStore();
  const [games, setGames] = useState<Game[]>(initialGames);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(initialError);
  const listRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);
  const pageSize = 12;

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    let isCancelled = false;

    const loadGames = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const nextGames = await getGames({
          sortBy,
          platform,
          category: genre || undefined,
        });

        if (isCancelled) return;
        setGames(nextGames);
        setCurrentPage(1);
      } catch {
        if (isCancelled) return;
        setErrorMessage("Something went wrong while loading games. Please try again.");
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    };

    void loadGames();

    return () => {
      isCancelled = true;
    };
  }, [sortBy, platform, genre]);

  const pagesCount = Math.ceil(games.length / pageSize);
  const safeCurrentPage = Math.min(currentPage, Math.max(pagesCount, 1));
  const startIndex = (safeCurrentPage - 1) * pageSize;
  const visibleGames = games.slice(startIndex, startIndex + pageSize);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const retry = () => {
    setCurrentPage(1);
    setIsLoading(true);
    setErrorMessage("");
    void getGames({ sortBy, platform, category: genre || undefined })
      .then((nextGames) => {
        setGames(nextGames);
      })
      .catch(() => {
        setErrorMessage("Something went wrong while loading games. Please try again.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return {
    currentPage: safeCurrentPage,
    visibleGames,
    pagesCount,
    totalCount: games.length,
    isLoading,
    errorMessage,
    listRef,
    handlePageChange,
    retry,
  };
};
