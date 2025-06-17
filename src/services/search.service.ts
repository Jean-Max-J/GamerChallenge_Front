import type { IChallenge } from '../@types/challenge';
import type { IGame } from '../@types/game';
import type { IUser } from '../@types/user';
import axiosConfig from './axiosConfig'; 

type SearchResult = {
    users: IUser[];
    challenges: IChallenge[];
    games: IGame[];
  };

export async function getSearchByQuery(query: string): Promise<SearchResult> {
    const response = await axiosConfig.get('/search', {
      params: { query }
    });
    return response.data;
  }

  export async function getSearchByUsername(username: string): Promise<SearchResult> {
    const response = await axiosConfig.get('/users/search', {
      params: { username }
    });
    return response.data;
  }