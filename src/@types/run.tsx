export interface IVote_Run{
    id: number;
    user_id: number;
    run_id: number;
    createdAt: Date;
}

export interface IRun{
    id: number;
    title: string;
    username?: string | null;
    challenge_name: string;
    challenge_description?: string;
    game_id?: number;
    challenge_id?: number;
    game_avatar?: string;
    rating: number | null;
    rank?: number | null;
    video_url?: string;
    challengers_count?: number;
    votes?: number;
    createdAt?: Date;
}