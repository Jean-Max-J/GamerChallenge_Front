import type { Genre } from '../@types/game';
import axiosConfig from './axiosConfig'; 


export async function getAllGenres(): Promise<Genre[]> {
    const response = await axiosConfig.get('/genres');
    return response.data;
};