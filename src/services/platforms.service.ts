import type { Platform } from '../@types/game';
import axiosConfig from './axiosConfig'; 


export async function getAllPlatforms(): Promise<Platform[]> {
    const response = await axiosConfig.get('/platforms');
    return response.data;
};