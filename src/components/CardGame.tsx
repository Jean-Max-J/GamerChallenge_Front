import { NavLink } from 'react-router';
import { type IGame } from '../@types/game';

export default function CardGame({ game }: {game: IGame}) {
  return (
    <NavLink to={`/jeux/${game.slug}`}>
      <div className="card lg:card-side rounded-none shadow-none max-h-64 border-b-2 border-b-gray-50 pb-1 max-lg:flex-row">
        <img className="max-w-32 max-h-32" src={game.game_cover} alt="Image du jeux" />
        <div className="card-body">
          <h2 className="card-title">{game.name}</h2>
        </div>
      </div>
    </NavLink>
  );
}
