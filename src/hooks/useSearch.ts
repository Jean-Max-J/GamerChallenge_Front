import { useQuery } from '@tanstack/react-query';
import { getSearchByQuery, getSearchByUsername } from '../services/search.service';

type SearchType = 'query' | 'username';

export function useSearch(type: SearchType, value: string) {
  return useQuery({
    queryKey: ['search', type, value],
    queryFn: () => {
        //On choisis dynamiquement si on cherche un username (pour la recherche de personne a follow / pour invitations de groupes)
      if (type === 'username') {
        return getSearchByUsername(value);
      } else {
        //Sinon on est sur uen recherche global (jeux, challenges, personnes)
        return getSearchByQuery(value);
      }
    },

    //Ne lance la requete seulement quand la valeur de search est superieur ou égale a 2 characters
    enabled: value.trim().length >= 2,

    //valeur en MS , pour gardé en cache la recherche pendant 60s
    staleTime: 60_000,
  });
}