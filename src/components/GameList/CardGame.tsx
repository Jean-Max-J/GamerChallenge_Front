import { profilePage } from "../../data/fullDataset";

export default function CardGame({ image, title, slug }: CardGameProps) {
  return (
    <div className="card lg:card-side rounded-none shadow-none border-b-2 border-b-gray-50 pb-1">

        <img
          src={image}
          alt="image d'un jeu"
          className="max-h-28 max-w-28 sm:max-h-50 sm:max-w-50 place-self-center"
        />
      

      <div className="card-body">
        <div className="flex flex-col max-lg:flex max-lg:flex-col">
          <h1 className="card-title">{title}</h1>
          <a className="w-fit hover:underline hover:text-accent hover:cursor-pointer italic" href={`/jeux/${slug}`}>
            Voir détail du jeu
          </a>
          <div className="flex flex-col gap-4 mt-4 justify-center">
            {profilePage.profiles.slice(0, 3).map((p) => (
              <div key={p.username} className="flex items-center ">
                <div className="flex items-center gap-2">
                  <div className="avatar ">
                    <div className="w-8 rounded-full ring-2 ring-primary ring-offset-base-100">
                      <img src={p.avatar} alt={`${p.username}'s avatar`} />
                    </div>
                  </div>
                  <div>{p.username}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface CardGameProps {
  title: string;
  image: string;
  slug: string;
}
