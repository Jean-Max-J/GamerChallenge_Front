import { useEffect, useRef, useState } from 'react';
import debounce from 'lodash.debounce';
import { useSearchByQuery } from '../../hooks/useSearch';
import type { IUser } from '../../@types/user';
import { NavLink } from 'react-router';
import type { IChallenge } from '../../@types/challenge';
import type { IGame } from '../../@types/game';
import type { Groups } from '../../@types/groups';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // On init debounce une seul fois sur toute la durée de vie du composant
  const debounceSearch = useRef(
    debounce((value: string) => {
      setDebouncedQuery(value);
      //Et on initie la requete a partir de 500ms aprés que l'user ai fini d'écrire
    }, 500),
  ).current;

  useEffect(() => {
    debounceSearch(query);

    return () => {
      debounceSearch.cancel();
    };
  }, [query, debounceSearch]);

  const { data: suggestions } = useSearchByQuery(debouncedQuery);

  return (
    <div className="relative lg:w-1/3 max-md:mx-auto max-xl:mr-5">
      <label htmlFor="search">
        <input
          onChange={(e) => setQuery(e.target.value)}
          className="bg-white text-black border border-gray-300 rounded-md p-2 w-full"
          type="search"
          name="search"
          id="search"
          placeholder="Nom de jeux, de joueurs ou de challenges"
          value={query}
          autoComplete="off"
        />
      </label>
      {suggestions && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-auto z-50 text-black">
          {Array.isArray(suggestions.games) && suggestions.games.length > 0 && (
            <div className="p-2">
              <h4 className="font-semibold mb-1">Jeux</h4>
              <ul>
                {suggestions.games.map((game: IGame) => (
                  <NavLink
                    onClick={() => {
                      setQuery('');
                      setDebouncedQuery('');
                    }}
                    to={`/jeux/${game.slug}`}
                  >
                    <li key={game.id} className="py-1 px-2 hover:bg-gray-100 cursor-pointer">
                      {game.name}
                    </li>
                  </NavLink>
                ))}
              </ul>
            </div>
          )}

          {Array.isArray(suggestions.users) && suggestions.users.length > 0 && (
            <div className="p-2 border-b border-gray-200">
              <h4 className="font-semibold mb-1">Utilisateurs</h4>
              <ul>
                {suggestions.users.map((user: IUser) => (
                  <NavLink
                    onClick={() => {
                      setQuery('');
                      setDebouncedQuery('');
                    }}
                    to={`/profile/${user.username}`}
                  >
                    <li key={user.id} className="py-1 px-2 hover:bg-gray-100 cursor-pointer">
                      {user.username}
                    </li>
                  </NavLink>
                ))}
              </ul>
            </div>
          )}

          {Array.isArray(suggestions.groups) && suggestions.groups.length > 0 && (
            <div className="p-2 border-b border-gray-200">
              <h4 className="font-semibold mb-1">Groupes</h4>
              <ul>
                {suggestions.groups.map((group: Groups) => (
                  <NavLink
                    onClick={() => {
                      setQuery('');
                      setDebouncedQuery('');
                    }}
                    to={`/groupes/${group.id && group.id.toString()}`}
                  >
                    <li key={group.id} className="py-1 px-2 hover:bg-gray-100 cursor-pointer">
                      {group.name}
                    </li>
                  </NavLink>
                ))}
              </ul>
            </div>
          )}

          {Array.isArray(suggestions.challenges) && suggestions.challenges.length > 0 && (
            <div className="p-2 border-b border-gray-200">
              <h4 className="font-semibold mb-1">Challenges</h4>
              <ul>
                {suggestions.challenges.map((challenge: IChallenge) => (
                  <NavLink
                    onClick={() => {
                      setQuery('');
                      setDebouncedQuery('');
                    }}
                    to={`/challenges/${challenge.id.toString()}`}
                  >
                    <li key={challenge.id} className="py-1 px-2 hover:bg-gray-100 cursor-pointer">
                      {challenge.title}
                    </li>
                  </NavLink>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
