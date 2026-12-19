import type { Game } from "~/entities/game";
import { GameCatalog } from "~/widgets/game-catalog";
import { HomeHero } from "./ui/HomeHero";

type HomePageProps = {
  initialGames: Game[];
  initialError?: string;
};

const HomePage = ({ initialGames, initialError = "" }: HomePageProps) => {
  return (
    <div className="py-10 inline-padding">
      <HomeHero />

      <GameCatalog initialGames={initialGames} initialError={initialError} />
    </div>
  );
};

export default HomePage;
