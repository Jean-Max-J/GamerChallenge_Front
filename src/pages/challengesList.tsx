import { NavLink } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { type IChallenge } from '../@types/challenge';
import { getAllChallenges } from '../services/challenges.service';
import QueryStatusDisplay from '../components/QueryStatusDisplay';
import { useState } from 'react';

export default function ChallengesList() {
  const [page,setPage]= useState(1);
  const pageSize=9;

  const { data, isLoading, error } = useQuery({
    
    queryKey: ['challenges',page],
    queryFn:()=> getAllChallenges({ limit: pageSize,
        offset: (page - 1) * pageSize,}),
  });
const challenges = data &&  data.challenges ? data.challenges:[]
  if (isLoading || error) {
    return <QueryStatusDisplay isLoading={isLoading} error={error} />;
  }
  const numOfPages = Math.ceil(
    data && data.count ? data.count / pageSize : 0,
  );
const pages = Array.from({ length: numOfPages }, (_, index) => index + 1);
  return (
    <div className="flex flex-col w-[80%] m-auto">
      <h1 className="text-4xl text-center mb-5">Listes des défis</h1>
      <ul className="mx-auto bg-[image:var(--tb-gradient)] p-5 flex sm:flex-row flex-col flex-wrap justify-evenly max-w-full gap-5">
        {Array.isArray(challenges) && challenges.map((challenge: IChallenge) => (
          <li key={challenge.id} className="flex flex-col gap-2 sm:w-1/2 lg:w-1/4">
            <NavLink
              to={`/challenges/${challenge.id}`}
              className="block bg-[#360591bd] hover:scale-110 transition-transform duration-300 cursor-pointer hover:bg-[#1e0947bd] card lg:card-side rounded-none hover:shadow-[#3bf60d] hover:shadow-[1px_1px_1px] hover:rounded-br-md hover:rounded-tl-md p-5 h-full"
            >
              <div className="flex flex-col gap-2 h-full">
                <div className="flex flex-col justify-baseline border-b-1 border-[#3bf60d] py-5">
                  <h2 className="text-center !font-heading">{challenge.title}</h2>
                  <em className="text-center">{challenge.Game?.name}</em>
                </div>
                <span className="border-b-1 border-[#3bf60d] py-5">{challenge.rules}</span>
                <p className="py-5">{challenge.description}</p>
              </div>

            </NavLink>
          </li>
        ))}
      </ul>
      <div className="self-place-center m-auto">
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
    </div>
    
  );
}