import { type IUser } from './user';

export interface IGame {
  id: number;
  name: string;
  slug: string;
  synopsis?: string;
  releaseDate?: Date;
  editor?: string;
  developer?: string;
  avatar?: string;
  rating?: number;
  leaderboard?: ILeaderboard[];
  game_cover: string;
}

export interface ILeaderboard {
  user: IUser;
  rank: number;
  avatar: string;
}
