import { NavLink } from 'react-router';
// import { challengePage } from '../data/fullDataset';
import { useQuery } from '@tanstack/react-query';
import { type IChallenge } from '../@types/challenge';
import { getAllChallenges } from '../services/challenges.service';
import LoadingBar from '../components/loadingBar';

//const challenges = challengePage.challenges;

export default function ChallengesList() {
  //on destructure ce que tanstack query renvoi
  const {
    //on lui dis que l'ont veux que les data soit renommé en challenges
    data: challenges = [],
    isLoading,
    error,
  } = useQuery({
    //ceci est la clé pour identifié la requête
    //pour la recupéré en cache qui est geré automatiquement
    queryKey: ['challenges'],
    //Nom de la fonction pour récupérer les données
    //ici elle se trouve dans le fichier services/challenges.service.ts directement
    queryFn: getAllChallenges,
  });

  if (isLoading) {
    return (
      <div className="m-auto">
        <LoadingBar />
      </div>
    );
  }

  if (error) {
    return <div className="text-center animate-glow text-4xl">Error: {error.message}</div>;
  }

  return (
    <div className="w-[80%] m-auto">
      <h1 className="text-4xl text-center mb-5">Listes des défis</h1>
      <ul className="mx-auto bg-[image:var(--tb-gradient)] p-5 flex sm:flex-row flex-col flex-wrap justify-evenly max-w-full gap-5">
        {challenges.map((challenge: IChallenge) => (
          <li key={challenge.id} className="flex flex-col gap-2 sm:w-1/2 lg:w-1/4">
            <NavLink
              to={`/challenges/${challenge.id}`}
              className="block bg-[#360591bd] hover:scale-110 transition-transform duration-300 cursor-pointer hover:bg-[#1e0947bd] card lg:card-side rounded-none hover:shadow-[#3bf60d] hover:shadow-[1px_1px_1px] hover:rounded-br-md hover:rounded-tl-md p-5 h-full"
            >
              <div className="flex flex-col gap-2 h-full">
                <div className="flex flex-col justify-baseline border-b-1 border-[#3bf60d]">
                  <h2 className="text-center !font-heading">{challenge.title}</h2>
                  <em className="text-center">{challenge.Game?.name}</em>
                </div>
                <span className="border-b-1 border-[#3bf60d]">{challenge.rules}</span>
                <p>{challenge.description}</p>
              </div>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
