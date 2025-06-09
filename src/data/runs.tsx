export interface IRun{
    id: number;
    creatorId: number;
    gameId: number;
    challengeId: number;
    rate: number;
    video: string;
    createdAt: Date;
}

export default [
    {
        id: 1,
        creatorId: 1,
        gameId: 1,
        challengeId: 1,
        rate: 5,
        video: "https://www.youtube.com/watch?v=example1",
        createdAt: new Date()
    },
    {
        id: 2,
        creatorId: 2,
        gameId: 2,
        challengeId: 1,
        rate: 4,
        video: "https://www.youtube.com/watch?v=example2",
        createdAt: new Date()
    },
    {
        id: 3,
        creatorId: 3,
        gameId: 3,
        challengeId: 1,
        rate: 5,
        video: "https://www.youtube.com/watch?v=example3",
        createdAt: new Date()
    }
] as IRun[];
