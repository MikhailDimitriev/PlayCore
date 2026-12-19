import { get } from "~/shared/api";
import type { GameDto } from "../model/dto";
import { mapToGame } from "../model/mappers";
import type { Game, GameListParams } from "../model/types";

export async function getGames(params: GameListParams = {}): Promise<Game[]> {
  const dto = await get<GameDto[]>("/games", {
    platform: params.platform && params.platform !== "all" ? params.platform : undefined,
    category: params.category || undefined,
    "sort-by": params.sortBy,
    tag: params.tag || undefined,
  });

  return dto.map(mapToGame);
}