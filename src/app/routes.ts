import type { RouteConfig } from "@react-router/dev/routes";
import { index, route } from "@react-router/dev/routes";

export default [
  index("./routes/home.tsx", { id: "home" }),
  route("game/:gameId", "./routes/game-item.tsx", { id: "game-item" }),
  route("favorites", "./routes/favorites.tsx", { id: "favorites" }),
  route("*", "./routes/not-found.tsx", { id: "not-found" }),
] satisfies RouteConfig;
