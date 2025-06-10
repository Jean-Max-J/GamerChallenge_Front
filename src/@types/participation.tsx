export interface IRun{
    id: number;
    video_url: string;
    description: string;
    createdAt: Date;
    user_id: number;
    challenge_id: number;
}

export interface IVote_Run{
    id: number;
    user_id: number;
    run_id: number;
    createdAt: Date;
}