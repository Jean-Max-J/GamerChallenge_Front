import CardDefi from './CardDefi';
import type { IGame } from '../data/games';

export default function RunList({title, gradient, gameList}: {title: string, gradient: string, gameList: IGame[]}) {
  return (
    <div>
      <div className="font-heading text-gray-50 text-xl pl-4">{title}</div>
      <div className={`flex flex-col p-4 gap-4 bg-[image:${gradient}] text-gray-50`}>
        {gameList.map((game) => (
          <CardDefi
            title={game.title}
            defi={game.defi}
            rating={game.rating}
            pseudo={game.pseudo}
            videolink={game.videolink}
            image={game.image}
            avatar={game.avatar}
          />
        ))}
      </div>
    </div>
  );
}
