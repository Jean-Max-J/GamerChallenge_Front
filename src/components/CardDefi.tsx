import type { IChallengeCard } from '../@types/challenge';

export default function CardDefi({
  title,
  challenge_name,
  rating,
  username,
  rank,
  video_url,
  game_avatar,
}: IChallengeCard) {


  return (
    <div className="card lg:card-side rounded-none shadow-none max-h-64 border-b-2 border-b-gray-50 pb-1">
      <figure>
        <img src={game_avatar} alt="Image du jeux" />
      </figure>

      <div className="card-body">
        <div className="flex flex-grow">
          <div className="flex flex-grow flex-col pr-2">
            <h2 className="card-title">{title}</h2>
            <p>{challenge_name}</p>
            <div className="rating">
              <input
                type="radio"
                name="rating"
                className="mask mask-star-2 bg-secondary"
                aria-label="1 star"
                defaultChecked={rating === 1}
              />
              <input
                type="radio"
                name="rating"
                className="mask mask-star-2 bg-secondary"
                aria-label="2 star"
                defaultChecked={rating === 2}
              />
              <input
                type="radio"
                name="rating"
                className="mask mask-star-2 bg-secondary"
                aria-label="3 star"
                defaultChecked={rating === 3}
              />
              <input
                type="radio"
                name="rating"
                className="mask mask-star-2 bg-secondary"
                aria-label="4 star"
                defaultChecked={rating === 4}
              />
              <input
                type="radio"
                name="rating"
                className="mask mask-star-2 bg-secondary"
                aria-label="5 star"
                defaultChecked={rating === 5}
              />
            </div>
          </div>

          {username ? (
          <div className="flex flex-col gap-2 justify-center">
            <div className="flex items-center gap-2">
              <div className="avatar">
                <div className="ring-primary ring-offset-base-100 w-8 rounded-full ring-2">
                  <img src={game_avatar} />
                </div>
              </div>
              <span>{username}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                <path
                  fill="white"
                  d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zM188.3 147.1c7.6-4.2 16.8-4.1 24.3 .5l144 88c7.1 4.4 11.5 12.1 11.5 20.5s-4.4 16.1-11.5 20.5l-144 88c-7.4 4.5-16.7 4.7-24.3 .5s-12.3-12.2-12.3-20.9l0-176c0-8.7 4.7-16.7 12.3-20.9z"
                />
              </svg>
              <a href={video_url}>Lien vers la vidéo</a>
            </div>
          </div>
          ) : rank ? (
          <div className="flex flex-col gap-2 justify-center">
            <div className="flex items-center gap-2">
              <span>rank: {rank}</span>
            </div>
            <div className="flex items-center gap-2">
              <a href={video_url}>Lien vers la vidéo</a>
            </div>
          </div>
          ) : 
          <div className="flex flex-col gap-2 justify-center">
            <div className="flex items-center gap-2">
              <a href={video_url}>Lien vers la vidéo</a>
            </div>
            <div className="flex items-center gap-2">
              <a href="#">Abandonner</a>
            </div>
          </div>
          }
        </div>
      </div>
    </div>
  );
}