import { useQuery } from '@tanstack/react-query';
import { getAllGroups } from '../services/groups.service';
import Button from '../components/button';
import { useState } from 'react';
import QueryStatusDisplay from '../components/QueryStatusDisplay';
import { useGroupMembership } from '../hooks/useGroupMembership';
import { NavLink } from 'react-router';

export default function GroupsList() {
  const [page, setPage] = useState(1);
  const pageSize = 18;
  const { data, isLoading, error } = useQuery({
    // On utilise la clé pour refetch quand les données changent
    queryKey: ['groups', page],
    queryFn: () => getAllGroups({ limit: pageSize, offset: (page - 1) * pageSize }),
  });

  const groups = data && data.groups ? data.groups : [];
  const numOfPages = Math.ceil(data && data.count ? data.count / pageSize : 0);

  // on transform le nombre de page en array et on compte l'index en lui definissant la longeur de nombre de page max
  // le _ c'est pour dire qu'aucun premier parametre n'est pas utilisé
  const pages = Array.from({ length: numOfPages }, (_, index) => index + 1);

  const { isMember, toggleMembership } = useGroupMembership();

  if (isLoading || error) {
    return <QueryStatusDisplay isLoading={isLoading} error={error} />;
  }

  return (
    <>
      <ul className="grid grid-cols-6 grid-rows-3 max-sm:grid-cols-3 max-xl:grid-cols-4 justify-start py-5 px-8 gap-8 bg-[image:var(--tb-gradient)] mb-8 mx-8 max-h-screen min-h-screen">
        {groups?.map((group) => {
          return (
            <li
              key={group.id}
              className="
        bg-[#360591bd]
        items-center
        h-full
        max-sm:flex-auto
        grid grid-rows-3 w-full 
        transition-transform duration-300 
        card rounded-none 
        hover:shadow-[#3bf60d] hover:shadow-[1px_1px_1px] 
        hover:rounded-br-md hover:rounded-tl-md p-5
      "
            >
              <h4 className="justify-self-start hover:text-accent">
                <NavLink to={`/groupes/${group.id}`}>{group.name}</NavLink>
              </h4>
              <div className="border-b border-b-accent w-full justify-self-center"></div>
              <p className="justify-self-end">{group.description}</p>
              {group.id !== undefined ? (
                <Button onClick={() => toggleMembership(group.id!)}>
                  {isMember(group.id!) ? 'Quitter' : 'Rejoindre'}
                </Button>
              ) : null}
            </li>
          );
        })}
      </ul>
      <div className="m-auto">
        {pages.map((pageNum: number) => (
          <button
            className="rounded-full bg-[#1e0947] text-[#3bf60d] px-4 py-2 mx-1 cursor-pointer hover:bg-[#3bf60d] hover:text-[#1e0947] transition-colors duration-300"
            key={pageNum}
            onClick={() => setPage(pageNum)}
          >
            {pageNum}
          </button>
        ))}
      </div>
    </>
  );
}
