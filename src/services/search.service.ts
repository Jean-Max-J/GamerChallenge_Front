import type { SearchResult } from '../@types/searchResult';
import type { IUser } from '../@types/user';
import axiosConfig from './axiosConfig'; 



export async function getSearchByQuery(query: string): Promise<SearchResult> {
    const response = await axiosConfig.get('/search', {
      params: { query }
    });
    return response.data;
  }

  export async function getSearchByUsername(username: string): Promise<IUser> {
    const response = await axiosConfig.get('/users/search', {
      params: { username }
    });
    return response.data[0];
  }