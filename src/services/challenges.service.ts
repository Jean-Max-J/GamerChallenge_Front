import type { IChallenge } from '../@types/challenge';
import axiosConfig from './axiosConfig';  // adapte le chemin si besoin

// Exemple : récupérer la liste des challenges

export async function getAllChallenges(): Promise<IChallenge[]> {
    const response = await axiosConfig.get('/challenges');
    return response.data;
};

export async function getChallengeById(id: string): Promise<IChallenge>{
    const response = await axiosConfig.get(`/challenges/${id}`);
    return response.data
}