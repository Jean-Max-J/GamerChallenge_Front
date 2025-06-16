import { NavLink } from 'react-router';
import { type IGame } from '../@types/game';

export default function CardGame({ game }: { game: IGame }) {
  return (
    <NavLink to={`/jeux/${game.slug}`}>
      <div className="card lg:card-side rounded-none shadow-none max-h-64 border-b-2 border-b-gray-32 pb-1 max-lg:flex-row">
        <div
          className="h-32 sm:max-h-32 sm:max-w-32 self-center bg-cover bg-center aspect-square rounded border-[#3cf60d91] border"
          style={{
            backgroundImage: `url(${game.game_cover})`,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
          }}
        ></div>
        <div className="card-body">
          <h2 className="card-title">{game.name}</h2>
        </div>
      </div>
    </NavLink>
  );
}
