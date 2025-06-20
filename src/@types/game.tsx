import { type IUser } from './user';
import { type IChallenge } from './challenge';

export interface IGame {
  id: number;
  User: IUser;
  Challenge: IChallenge;
  name: string;
  slug: string;
  synopsis?: string;
  release_date?: Date;
  editor?: string;
  developper?: string;
  rating?: number;
  //leaderboard?: ILeaderboard[];
  game_cover: string;
  Challenges?: IChallenge[];
  Genres?: Genre[];
  Platforms?: Platform[];
}

export interface ILeaderboard {
  user: IUser;
  rank: number;
  avatar: string;
}

export type Genre = {
  id: number;
  name: string;
};

export type Platform = {
  id: number;
  name: string;
};
