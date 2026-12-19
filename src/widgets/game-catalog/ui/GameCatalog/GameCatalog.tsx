import { useGameStore } from "~/entities/game";
import type { Game } from "~/entities/game";
import { Pagination } from "~/shared/ui/Pagination";
import { useGamesCatalog } from "../../model/useGamesCatalog";
import { CatalogFilters } from "../CatalogFilters";
import { GameList } from "../GameList";

type GameCatalogProps = {
  initialGames: Game[];
  initialError?: string;
};

const GameCatalog = ({ initialGames, initialError = "" }: GameCatalogProps) => {
  const gamesFiltersReset = useGameStore((state) => state.gamesFiltersReset);
  const {
    currentPage,
    visibleGames,
    pagesCount,
    totalCount,
    isLoading,
    errorMessage,
    listRef,
    handlePageChange,
    retry,
  } = useGamesCatalog({ initialGames, initialError });

  return (
    <div ref={listRef} className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <CatalogFilters />
        {!errorMessage && (
          <p className="text-sm text-mist" aria-live="polite">
            {totalCount} {totalCount === 1 ? "game" : "games"}
          </p>
        )}
      </div>

      {errorMessage ? (
        <div className="rounded-xl border border-edge bg-surface-raised p-8 text-center">
          <p className="text-lg font-medium text-frost">Could not load games</p>
          <p className="mt-2 text-sm text-mist">{errorMessage}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-5 inline-flex min-h-10 items-center justify-center rounded-lg bg-phosphor px-5 py-2.5 font-display text-sm font-semibold text-surface transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-phosphor"
          >
            Try again
          </button>
        </div>
      ) : isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="Loading games">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-lg border border-edge bg-surface-raised"
            >
              <div className="aspect-video w-full animate-pulse bg-edge/70" />
              <div className="space-y-3 p-4">
                <div className="h-5 w-3/4 animate-pulse rounded bg-edge/70" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-edge/70" />
              </div>
            </div>
          ))}
        </div>
      ) : visibleGames.length === 0 ? (
        <div className="rounded-xl border border-edge bg-surface-raised p-10 text-center">
          <p className="text-lg font-medium text-frost">No games found</p>
          <p className="mt-2 text-sm text-mist">
            Try a different platform, genre, or sorting option.
          </p>
          <button
            type="button"
            onClick={gamesFiltersReset}
            className="mt-5 inline-flex min-h-10 items-center justify-center rounded-lg bg-phosphor px-5 py-2.5 font-display text-sm font-semibold text-surface transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-phosphor"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <GameList games={visibleGames} />
      )}

      {!isLoading && !errorMessage && pagesCount > 1 && (
        <Pagination
          currentPage={currentPage}
          pagesCount={pagesCount}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export { GameCatalog };
