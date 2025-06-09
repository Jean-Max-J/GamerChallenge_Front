export interface IChallenge{
    id: number;
    userId: number;
    gameId: number;
    title: string;
    slug: string;
    rules: string;
    votes: number;
    createdAt: Date;
}
