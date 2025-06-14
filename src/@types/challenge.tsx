import { type IGame } from "./game";

export interface IChallenge{
    id: number;
    title: string;
    slug: string;
    Game: IGame,
    description: string;
    rules: string;
    createdAt: Date;
    user_id: number;
    game_id: number;
    votes: number;
}

export interface IVote_Challenge{
    id: number;
    user_id: number;
    challenge_id: number;
    createdAt: Date;
}