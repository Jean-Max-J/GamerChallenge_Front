export interface IChallenge{
    id: number;
    profileId: number;
    gameId: number;
    name: string;
    description: string;
    votes: number;
    createdAt: Date;
}

export default [
    {
        id: 1,
        profileId: 1,
        gameId: 1,
        name: "Speedrun any%",
        description: "Finir le jeu le plus vite possible sans aucune restriction",
        votes: 0,
        createdAt: new Date()
    }
] as IChallenge[];