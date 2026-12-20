import { GENRE_OPTIONS, PLATFORM_OPTIONS, SORT_OPTIONS } from "~/entities/game";
import { SearchInput } from "~/shared/ui/SearchInput";
import { Select } from "~/shared/ui/Select";
import { DEFAULT_CATALOG_PARAMS } from "~/widgets/game-catalog";
import { useCatalogParams } from "../../model/useCatalogParams";

const CatalogFilters = () => {
  const {
    params,
    setSortBy,
    setPlatform,
    setGenre,
    setSearch,
    reset,
  } = useCatalogParams();

  const hasFilters =
    params.sortBy !== DEFAULT_CATALOG_PARAMS.sortBy ||
    params.platform !== DEFAULT_CATALOG_PARAMS.platform ||
    params.genre !== DEFAULT_CATALOG_PARAMS.genre ||
    params.search !== DEFAULT_CATALOG_PARAMS.search;

  return (
    <div className="flex flex-wrap items-end gap-4">
      <SearchInput
        id="game-search"
        label="Search"
        value={params.search}
        onChange={setSearch}
        placeholder="Search by title"
      />

      <Select
        id="game-sort"
        label="Sort by"
        value={params.sortBy}
        options={SORT_OPTIONS}
        onChange={setSortBy}
      />

      <Select
        id="game-platform"
        label="Platform"
        value={params.platform}
        options={PLATFORM_OPTIONS}
        onChange={setPlatform}
      />

      <Select
        id="game-genre"
        label="Genre"
        value={params.genre}
        options={GENRE_OPTIONS}
        onChange={setGenre}
      />

      {hasFilters && (
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-10 items-center justify-center rounded-lg border border-edge px-4 py-2 text-sm font-medium text-mist transition-colors hover:border-phosphor/70 hover:text-phosphor focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phosphor"
        >
          Clear
        </button>
      )}
    </div>
  );
};

export { CatalogFilters };
