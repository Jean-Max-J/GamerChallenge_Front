
import type { IGame } from '../@types/game';
import type { IGetAllGamesParams, IPaginatedGames } from '../@types/gameFilter';
import axiosConfig from './axiosConfig'; 

export async function getAllGames(query?: IGetAllGamesParams): Promise<IPaginatedGames> {
    const response = await axiosConfig.get('/games', { params: query });
    return response.data;
};

export async function getGameBySlug(slug: string): Promise<IGame> {
    const response = await axiosConfig.get(`/games/${slug}`);
    return response.data; 
  }
