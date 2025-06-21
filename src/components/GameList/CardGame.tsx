import { NavLink } from 'react-router';
import { type IGame } from '../../@types/game';
import { formatDate } from '../../utils/formatDate';

export default function CardGame({ game }: { game: IGame }) {
  return (
    <NavLink
      to={`/jeux/${game.slug}`}
      className="
        bg-[#360591bd] 
       
         max-sm:flex-auto        flex hover:scale-110 w-full 
        transition-transform duration-300 
        cursor-pointer hover:bg-[#1e0947bd] 
        card lg:card-side rounded-none 
        hover:shadow-[#3bf60d] hover:shadow-[1px_1px_1px] 
        hover:rounded-br-md hover:rounded-tl-md p-5
      "
    >
      <div
        className="
          h-42 sm:max-h-50 sm:max-w-50 self-center 
          bg-cover bg-center aspect-square rounded 
          border-[#3cf60d91] border
          flex-shrink-0
        "
        style={{
          backgroundImage: `url(${game.game_cover})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          maxHeight: 'calc(200px)', // tu peux ajuster ici selon ta hauteur souhaitée
          minHeight: '150px',
        }}
      ></div>

      <div className="card-body place-self-center flex-grow">
        <div className="flex flex-col gap-5 justify-around max-lg:flex max-lg:flex-col">
          <div>
            <h1 className="self-start card-title max-lg:text-center text-shadow-black text-shadow-lg">
              {game.name}
            </h1>
            <p className="flex flex-col">
              <span>{game.editor}</span>
              <span>{game.developper}</span>
              <span>{formatDate(game.release_date!)}</span>
            </p>
          </div>
          <p className="line-clamp-3">{game.synopsis}</p>
        </div>
      </div>
    </NavLink>
  );
}
