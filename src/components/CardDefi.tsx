import { useMemo } from 'react';

export default function CardDefi({
  title,
  defi,
  //rating,
  pseudo,
  videolink,
  image,
  avatar,
}: CardGameProps) {
  function genererChaineAleatoire(longueur: number): string {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let resultat = '';
    for (let i = 0; i < longueur; i++) {
      const index = Math.floor(Math.random() * caracteres.length);
      resultat += caracteres[index];
    }
    return resultat;
  }

  // Génère un nom unique pour le groupe de rating à chaque création du composant
  const ratingName = useMemo(() => genererChaineAleatoire(8), []);

  return (
    <div className="card lg:card-side rounded-none shadow-none border-b-2 border-b-gray-50 pb-1">
      <img
        src={image}
        alt="Image du jeux"
        className="max-h-32 max-w-32 sm:max-h-64 sm:max-w-64 place-self-center"
      />

      <div className="card-body ">
        <div className="flex flex-grow max-lg:flex max-lg:flex-col items-center">
          <div className="flex flex-grow flex-col items-center gap-2">
            <h2 className="card-title">{title}</h2>
            <p>{defi}</p>
            <div className="rating mb-2">
              <input
                type="radio"
                name={ratingName}
                className="mask mask-star-2 bg-accent"
                aria-label="1 star"
              />
              <input
                type="radio"
                name={ratingName}
                className="mask mask-star-2 bg-accent"
                aria-label="2 star"
              />
              <input
                type="radio"
                name={ratingName}
                className="mask mask-star-2 bg-accent"
                aria-label="3 star"
              />
              <input
                type="radio"
                name={ratingName}
                className="mask mask-star-2 bg-accent"
                aria-label="4 star"
              />
              <input
                type="radio"
                name={ratingName}
                className="mask mask-star-2 bg-accent"
                aria-label="5 star"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2 justify-center">
            <div className="flex items-center gap-2">
              <div className="avatar">
                <div className="ring-primary ring-offset-base-100 w-8 rounded-full ring-2">
                  <img src={avatar} />
                </div>
              </div>
              <span>{pseudo}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                <path
                  fill="white"
                  d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zM188.3 147.1c7.6-4.2 16.8-4.1 24.3 .5l144 88c7.1 4.4 11.5 12.1 11.5 20.5s-4.4 16.1-11.5 20.5l-144 88c-7.4 4.5-16.7 4.7-24.3 .5s-12.3-12.2-12.3-20.9l0-176c0-8.7 4.7-16.7 12.3-20.9z"
                />
              </svg>
              <a href={videolink}>Lien vers la vidéo</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CardGameProps {
  title: string;
  defi: string;
  rating: number;
  pseudo: string;
  videolink: string;
  image: string;
  avatar: string;
}
