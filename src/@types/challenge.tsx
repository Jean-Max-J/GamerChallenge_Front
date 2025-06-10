export interface IChallenge{
    id: number;
    title: string;
    slug: string;
    description: string;
    rules: string;
    createdAt: Date;
    user_id: number;
    game_id: number;
}

export interface IVote_Challenge{
    id: number;
    user_id: number;
    challenge_id: number;
    createdAt: Date;
}


export interface IChallengeCard{
    id: number;
    title: string;
    username: string | null;
    challenge_name: string;
    game_avatar: string;
    rating: number | null;
    rank: number | null;
    video_url: string;
}