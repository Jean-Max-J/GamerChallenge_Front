import { type IUser } from "./user";

export interface IGame{
    id: number;
    name: string;
    slug: string;
    synopsis: string;
    releaseDate: Date;
    editor: string;
    developer: string;
    avatar: string;
}

export interface IGender{
    id: number;
    name: string;
}

export interface IPlatform{
    id: number;
    name: string;
}

export interface IGame_Gender{
    gender_id: number;
    game_id: number;
}

export interface IGame_Platform{
    platform_id: number;
    game_id: number;
}

export interface IGameCard{
    id: number;
    avatar: string;
    name: string;
    synopsis: string;
    releaseDate: Date;
    editor: string;
    developer: string;
    rating: number;
    leaderboard: ILeaderboardCards[];

}

export interface ILeaderboardCards{
    user: IUser;
    rank: number;
    avatar: string;
}