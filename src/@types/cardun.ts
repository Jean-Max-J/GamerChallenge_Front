import type { IChallenge } from "./challenge";
import type { IGame } from "./game";
import type { IUser } from "./user";

export interface ICardRun {
  id:number;
  title: string;
  User: IUser
  Challenge: IChallenge
  slug: string;
  challenge_name: string;
  challenge_id: string;
  rating: number;
  username: string;
  user_avatar: string;
  rank: number;
  video_url: string;
  game_cover: string;
  created_at: Date;
  Game?: IGame;
}
