import type { IChallenge } from "./challenge";
import type { IGame } from "./game";
import type { IUser } from "./user";

export type SearchResult = {
    users: IUser[];
    challenges: IChallenge[];
    games: IGame[];
  };