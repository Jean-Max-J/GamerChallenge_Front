import type {IChallenge} from "../@types/challenge";

export default [
    {
        id: 1,
        userId: 1,
        gameId: 1,
        title: "Speedrun any%",
        slug: "speedrun-any",
        rules: "Finir le jeu le plus vite possible sans aucune restriction",
        votes: 0,
        createdAt: new Date()
    }
] as IChallenge[];