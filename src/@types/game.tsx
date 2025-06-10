import { type IUser } from "./user";

export interface IGame{
    id: number;
    name: string;
    slug?: string;
    synopsis?: string;
    releaseDate?: Date;
    editor?: string;
    developer?: string;
    avatar?: string;
    rating?: number;
    leaderboard?: ILeaderboard[];
}

export interface ILeaderboard{
    user: IUser;
    rank: number;
    avatar: string;
}
