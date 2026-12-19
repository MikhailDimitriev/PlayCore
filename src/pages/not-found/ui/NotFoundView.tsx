import { Link } from "react-router";

const NotFoundView = () => {
  return (
    <section className="inline-padding py-16">
      <div className="mx-auto max-w-xl rounded-xl border border-edge bg-surface-raised p-10 text-center">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-phosphor">
          404
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-frost sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-mist">
          The page you were looking for does not exist. Head back to the catalog and keep exploring.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-10 items-center justify-center rounded-lg bg-phosphor px-6 py-3 font-display text-sm font-semibold text-surface transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-phosphor"
        >
          Back to catalog
        </Link>
      </div>
    </section>
  );
};

export { NotFoundView };
