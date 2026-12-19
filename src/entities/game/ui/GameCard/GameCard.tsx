import type { ReactNode } from "react";
import { Link } from "react-router";
import { RemoteImage } from "~/shared/ui/RemoteImage";

type GameCardProps = {
  id: number;
  title: string;
  thumbnail: string;
  genre: string;
  platform: string;
  action?: ReactNode;
};

const GameCard = ({
  id,
  title,
  thumbnail,
  genre,
  platform,
  action,
}: GameCardProps) => {
  return (
    <div className="group relative">
      <Link
        to={`/game/${id}`}
        className="flex h-full flex-col overflow-hidden rounded-lg border border-edge bg-surface-raised transition-colors hover:border-phosphor/70 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-phosphor"
      >
        <RemoteImage
          src={thumbnail}
          alt=""
          width={640}
          height={360}
          loading="lazy"
          decoding="async"
          className="aspect-video w-full bg-edge/40 object-cover"
        />
        <div className="flex flex-1 flex-col gap-3 p-4">
          <h3 className="font-display text-lg font-semibold leading-snug text-frost text-overflow-1">
            {title}
          </h3>
          <p className="mt-auto text-sm text-mist">
            {genre} · {platform}
          </p>
        </div>
      </Link>

      {action && <div className="absolute right-3 top-3">{action}</div>}
    </div>
  );
};

export { GameCard };
