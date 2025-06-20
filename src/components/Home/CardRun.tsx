import { NavLink } from 'react-router';
import type { ICardRun } from '../../@types/cardun';
import { formatDate } from '../../utils/formatDate';

export default function CardRun({
  title,
  slug,
  challenge_name,
  challenge_id,
  rating,
  username,
  user_avatar,
  rank,
  video_url,
game_cover,
  created_at,
}:ICardRun) {
  return (
    <div className=" card lg:card-side rounded-none shadow-none border-b-2 border-b-gray-50 pb-1">
      {/* <NavLink
        to={`/jeux/${slug}`}
        className="h-50 sm:max-h-50 sm:max-w-50 self-center bg-cover bg-center aspect-square rounded border-[#3cf60d91] border"
        style={{
          backgroundImage: `url(${game_avatar})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
      ></NavLink> */}

      <div className="card-body">
        <div className="flex flex-grow max-sm:flex-col gap-5">
          <div className="flex flex-grow flex-col pr-2">
            <h2 className="card-title hover:underline hover:text-accent hover:cursor-pointer">
              <NavLink to={`/jeux/${slug}`}>{title}</NavLink>
            </h2>
            <p className="italic hover:underline hover:text-accent hover:cursor-pointer">
              <NavLink to={`/challenges/${challenge_id}`}>{challenge_name}</NavLink>
            </p>
            <div className="rating">
              {Array.from({ length: 5 }, (_, index) => (
                <span
                  className="text-3xl bg-transparent"
                  key={index}
                  style={{ color: index < (rating || 0) ? 'gold' : 'white' }}
                >
                  {index < (rating || 0) ? '★' : '☆'}
                </span>
              ))}
            </div>
          </div>

          {username ? (
            <div className="flex flex-col gap-4 justify-center">
              <div className="flex items-center gap-2">
                <div className="avatar">
                  <div className="ring-primary ring-offset-base-100 w-8 rounded-full ring-2">
                    <img src={user_avatar} />
                  </div>
                </div>
                <NavLink to={`/profile/${username}`}>{username}</NavLink>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                  <path
                    fill="white"
                    d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zM188.3 147.1c7.6-4.2 16.8-4.1 24.3 .5l144 88c7.1 4.4 11.5 12.1 11.5 20.5s-4.4 16.1-11.5 20.5l-144 88c-7.4 4.5-16.7 4.7-24.3 .5s-12.3-12.2-12.3-20.9l0-176c0-8.7 4.7-16.7 12.3-20.9z"
                  />
                </svg>
                <NavLink to={`${video_url}`}>Lien vers la vidéo</NavLink>
              </div>
              <div className="flex items-center gap-2">
                <span>
                  {created_at
                    ? `Date de publication: ${formatDate(created_at as Date)}`
                    : 'Date de publication non disponible'}
                </span>
              </div>
            </div>
          ) : rank ? (
            <div className="flex flex-col gap-2 justify-center">
              <div className="flex items-center gap-2">
                <span>rank: {rank}</span>
              </div>
              <div className="flex items-center gap-2">
                <NavLink to={`${video_url}`}>Lien vers la vidéo</NavLink>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2 justify-center">
              <div className="flex items-center gap-2">
                <NavLink to={`${video_url}`}>Lien vers la vidéo</NavLink>
              </div>
              <div className="flex items-center gap-2">
                <a href="#" className="hover:underline hover:text-accent hover:cursor-pointer">
                  Abandonner
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
