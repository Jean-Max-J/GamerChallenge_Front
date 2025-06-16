import { type IChallenge } from "./challenge";
import { type IUser } from "./user";

export interface IVote_Run{
    id: number;
    user_id: number;
    run_id: number;
    createdAt: Date;
}

export interface IRun{
    id: number;
    User: IUser;
    Challenge: IChallenge;
    title: string;
    slug: string;
    username?: string | null;
    user_avatar?: string;
    challenge_name: string;
    challenge_description?: string;
    challenge_id?: number;
    game_avatar?: string;
    rating: number | null;
    rank?: number | null;
    video_url?: string;
    challengers_count?: number;
    votes?: number;
    created_at?: Date;
}