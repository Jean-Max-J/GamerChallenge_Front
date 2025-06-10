import CardGame from './CardGame';
import {homepageDataset} from '../data/fullDataset';

export default function GameList() {
  return (
    <div>
      <div className="font-heading text-gray-50 text-xl pl-4">Les jeux les plus populaires</div>
      <div className="flex flex-col p-4 gap-4 bg-[image:var(--bt-gradient)] text-gray-50">
        {homepageDataset.games.map((game) => (
          <CardGame key={game.id} title={game.name} image={game.game_avatar} slug={game.slug} />

        ))}
      </div>
    </div>
  );
}
