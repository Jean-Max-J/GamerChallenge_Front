import type { IChallenge } from '../@types/challenge';
import axiosConfig from './axiosConfig';  // adapte le chemin si besoin

// ** Récupérer la liste des challenges
export async function getAllChallenges(): Promise<IChallenge[]> {
    const response = await axiosConfig.get('/challenges');
    return response.data;
};

// ** Récupèrer un challenge par id
export async function getChallengeById(id: string): Promise<IChallenge>{
    const response = await axiosConfig.get(`/challenges/${id}`);
    return response.data
}

// ** Créer un new challenge
export async function  createChallenge (input: {
    title: string;
    description: string;
    slug:string;
    rules: string;
    user_id: number,
    game_id: number
}): Promise<IChallenge> {
    const response = await axiosConfig.post('/challenges/create', input);
    return response.data;
}

