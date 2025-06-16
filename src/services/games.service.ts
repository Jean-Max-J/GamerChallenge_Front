
import type { IGame } from '../@types/game';
import axiosConfig from './axiosConfig'; 

export async function getAllGames(): Promise<IGame[]> {
    const response = await axiosConfig.get('/games');
    console.log(response.data);
    return response.data;
};

export async function getGameBySlug(slug: string): Promise<IGame> {
    const response = await axiosConfig.get(`/games/${slug}`);
    return response.data; 
  }
