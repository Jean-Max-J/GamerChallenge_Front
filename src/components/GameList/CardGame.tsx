import { NavLink } from 'react-router';
import { type IGame } from '../../@types/game';

export default function CardGame({ game, isBestContributor }: {game: IGame, isBestContributor: boolean}) {
  return (
    <NavLink
      to={`/jeux/${game.slug}`}
      className="bg-[#360591bd] xl:max-w-[calc(33.333%-21.333px)] xl:flex-1/3 max-xl:flex-1/3 max-sm:flex-auto flex hover:scale-110 transition-transform duration-300 cursor-pointer hover:bg-[#1e0947bd] card lg:card-side rounded-none hover:shadow-[#3bf60d] hover:shadow-[1px_1px_1px] hover:rounded-br-md hover:rounded-tl-md p-5"
    >
      <div
        className="h-50 sm:max-h-50 sm:max-w-50 self-center bg-cover bg-center aspect-square rounded border-[#3cf60d91] border"
        style={{ backgroundImage: `url(${game.game_cover})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}
      ></div>

      <div className="card-body">
        <div className="flex flex-col max-lg:flex max-lg:flex-col">
          <h1 className="card-title max-lg:text-center text-shadow-black text-shadow-lg">
            {game.name}
          </h1>
          {isBestContributor && (
            <div className="flex flex-col gap-4 mt-4 justify-center">
              <div className="flex items-center gap-2">
                <div className="avatar ">
                  <div className="w-8 rounded-full ring-2 ring-primary ring-offset-base-100">
                    <img 
                      src={game.Challenges?.[0]?.User?.avatar} 
                      alt={`${game.Challenges?.[0]?.User?.username}'s avatar`} 
                    />
                  </div>
                </div>
                <div>{game.Challenges?.[0]?.User?.username}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </NavLink>
  );
}
