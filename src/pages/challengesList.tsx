import { NavLink } from 'react-router';
import { challengePage } from '../data/fullDataset';

const challenges = challengePage.challenges;

export default function ChallengesList() {
  return (
    <div className="w-[80%] m-auto">
      <h1 className="text-4xl text-center mb-5">Listes des défis</h1>
      <ul className=" mx-auto bg-[image:var(--tb-gradient)] p-5 flex sm:flex-row flex-col flex-wrap justify-evenly max-w-full gap-5">
        {challenges.map((challenge) => {
          return (
            <NavLink
              className="bg-[#360591bd] sm:flex-1/3 sm:w-1/2 sm:max-w-1/2 lg:max-w-1/3 lg:w-1/3 lg:flex-1/4 hover:scale-110 transition-transform duration-300 cursor-pointer hover:bg-[#1e0947bd] card lg:card-side rounded-none hover:shadow-[#3bf60d] hover:shadow-[1px_1px_1px] hover:rounded-br-md hover:rounded-tl-md p-5"
              to={`/challenges/${challenge.id}`}
            >
              <li className="flex flex-col gap-2" key={challenge.id}>
                <div className="flex flex-col justify-baseline border-b-1 border-[#3bf60d]">
                  <h2 className="text-center !font-heading">{challenge.title}</h2>
                  <em className="text-center">{challenge.game_id}Placeholder de nom de jeu</em>
                </div>
                <span className="border-b-1 border-[#3bf60d]">{challenge.rules}</span>

                <p>{challenge.description}</p>
              </li>
            </NavLink>
          );
        })}
      </ul>
    </div>
  );
}
