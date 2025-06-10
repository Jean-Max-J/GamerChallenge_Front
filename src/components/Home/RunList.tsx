import CardDefi from './CardDefi';
import games from '../../data/games';

export default function RunList({ title, gradient }: { title: string; gradient: string }) {
  return (
    <div>
      <div className="font-heading text-gray-50 text-xl pl-4 bg-[#1E0947] mt-4 ">{title}</div>
      <div className={`flex flex-col p-4 gap-4 bg-[image:${gradient}] text-gray-50`}>
        {games.map((game) => (
          <article key={game.slug}>
            <CardDefi
              title={game.title}
              defi={game.defi}
              rating={game.rating}
              pseudo={game.pseudo}
              videolink={game.videolink}
              image={game.image}
              avatar={game.avatar}
            />
          </article>
        ))}
      </div>
    </div>
  );
}
