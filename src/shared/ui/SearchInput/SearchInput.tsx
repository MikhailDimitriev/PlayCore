import { useEffect, useState } from "react";

type SearchInputProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

const SearchInput = ({
  id,
  label,
  value,
  onChange,
  placeholder,
}: SearchInputProps) => {
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    if (draft === value) return;

    const timeout = window.setTimeout(() => onChange(draft), 300);
    return () => window.clearTimeout(timeout);
  }, [draft, value, onChange]);

  const clear = () => {
    setDraft("");
    onChange("");
  };

  return (
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="text-sm text-mist">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="search"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={placeholder}
          className="min-h-10 w-full rounded-lg border border-edge bg-surface-raised px-3 py-2 pr-12 text-sm text-frost placeholder:text-mist/80 transition-colors hover:border-phosphor/70 focus-visible:border-phosphor/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phosphor sm:w-56 [&::-webkit-search-cancel-button]:hidden"
        />
        {draft && (
          <button
            type="button"
            onClick={clear}
            aria-label="Clear search"
            className="absolute right-0 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-lg text-lg text-mist transition-colors hover:text-phosphor focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phosphor"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export { SearchInput };
