import type { IChallenge } from '../@types/challenge';
import type { IGetAllChallengeParams, IPaginatedChallenges } from '../@types/challengeFilter';
import getCsrf from '../utils/getCsrf';
import axiosConfig from './axiosConfig';  // adapte le chemin si besoin

// ** Récupérer la liste des challenges
export async function getAllChallenges(query?: IGetAllChallengeParams): Promise<IPaginatedChallenges> {
    const response = await axiosConfig.get('/challenges',{params:query});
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
    rules: string;
    game_id: number
}): Promise<IChallenge> {
    const csrfToken = getCsrf('csrfToken');
    const response = await axiosConfig.post('/challenges/create', input, { headers: { 'x-csrf-token': csrfToken } });
    return response.data;
}

