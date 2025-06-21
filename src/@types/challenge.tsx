import type ICommentary from './commentary';
import { type IGame } from './game';
import type { IUser } from './user';

export interface IChallenge {
  id: number;
  title: string;
  slug: string;
  Game: IGame;
  description: string;
  rules: string;
  created_at: Date;
  user_id: number;
  game_id: number;
  VoteChallenges: IVote_Challenge[];
  User: IUser;
  Users: IUser[];
  Participations: IParticipation[];
  Comments: ICommentary[];
}

export interface IVote_Challenge {
  id: number;
  user_id: number;
  challenge_id: number;
  dateVote: Date;
}

export interface IParticipation {
  id: number;
  video_url: string;
  description: string;
  dateSubmit: Date;
  user_id: number;
  challenge_id: number;
  VoteParticipations: [];
  User: IUser;
  Challenge: IChallenge;
  created_at?: Date;
  game: IGame;
  Games?: IGame[];
  Users: IUser[];
}
