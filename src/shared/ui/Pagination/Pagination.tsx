import { getPageItems } from "./model/getPageItems";

type PaginationProps = {
  currentPage: number;
  pagesCount: number;
  onPageChange: (page: number) => void;
};

const arrowClass =
  "inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-edge bg-surface-raised px-3 py-2 text-sm font-medium text-frost transition-colors hover:border-phosphor/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phosphor disabled:cursor-not-allowed disabled:border-edge disabled:text-mist disabled:opacity-50 sm:px-4";

const pageClass =
  "inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phosphor";

const Pagination = ({ currentPage, pagesCount, onPageChange }: PaginationProps) => {
  const pageItems = getPageItems(currentPage, pagesCount);

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-2 pt-4"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className={arrowClass}
      >
        <span aria-hidden="true">←</span>
        <span className="hidden sm:inline">Previous</span>
      </button>

      {pageItems.map((item, index) => {
        if (item === "ellipsis") {
          return (
            <span
              key={`ellipsis-${index}`}
              aria-hidden="true"
              className="px-1 text-sm text-mist"
            >
              …
            </span>
          );
        }

        const isActive = item === currentPage;
        const tone = isActive
          ? "bg-phosphor font-semibold text-surface"
          : "border border-edge bg-surface-raised text-frost hover:border-phosphor/70";

        return (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-current={isActive ? "page" : undefined}
            aria-label={`Page ${item}`}
            className={`${pageClass} ${tone}`}
          >
            {item}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === pagesCount}
        aria-label="Next page"
        className={arrowClass}
      >
        <span className="hidden sm:inline">Next</span>
        <span aria-hidden="true">→</span>
      </button>
    </nav>
  );
};

export { Pagination };
