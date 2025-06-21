import { useQuery } from '@tanstack/react-query';
import { getSearchByQuery, getSearchByUsername } from '../services/search.service';
import type { SearchResult } from '../@types/searchResult';
import type { IUser } from '../@types/user';


export function useSearchByUsername(value: string) {
  return useQuery<IUser, Error>({
    queryKey: ['search', 'username', value],
    queryFn: () => getSearchByUsername(value),
    enabled: value.trim().length >= 2,
    // staleTime : permet de garder les données dans le cache pendant 60 secondes
    staleTime: 60_000,
  });
}

export function useSearchByQuery(value: string) {
  return useQuery<SearchResult, Error>({
    queryKey: ['search', 'query', value],
    queryFn: () => getSearchByQuery(value),
    enabled: value.trim().length >= 2,
    staleTime: 60_000,
  });
}