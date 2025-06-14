
import type { IGame } from '../@types/game';
import axiosConfig from './axiosConfig'; 

export async function getAllGames(): Promise<IGame[]> {
    const response = await axiosConfig.get('/games');
    return response.data;
};

