import { NavLink } from 'react-router';
import type { ICardRun } from '../../@types/cardun';
import { formatDate } from '../../utils/formatDate';
import { youtubeLinkToThumbnail } from '../../utils/getThumbnail';
import Button from '../button';
import { useMutation } from '@tanstack/react-query';
import { DeleteParticipation } from '../../services/participation.service';
import { toast } from 'react-toastify';
import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../contexts/AuthContext';

export default function CardRun({
  title,
  slug,
  challenge_name,
  challenge_id,
  rating,
  username,
  user_avatar,
  video_url,
  created_at,
  listTitle,
}: ICardRun) {

  const { user } = useAuth();
  const queryClient = useQueryClient();

  const deleteParticipation = useMutation({
    mutationFn: DeleteParticipation,
    onSuccess: () => {
      toast.success('Participation supprimée !');
      // mise à jour du cache pour qu'il refetch le user et les participations
      queryClient.invalidateQueries({ queryKey: ['participations'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
    onError: (error) => {
      console.error(error);
      toast.error('Erreur lors de la suppression de la participation');
    },
  });
  //On trouve l'id de la participation
  const participationId = user?.Participations.find((participation) => participation.challenge_id === Number(challenge_id))?.id;
  return (
    <div className=" card lg:card-side rounded-none shadow-none border-b-2 border-b-gray-50 pb-1">
      <NavLink
        target="_blank"
        to={video_url}
        className="h-50 sm:max-h-50 sm:max-w-50 self-center bg-cover bg-center aspect-square rounded border-[#3cf60d91] border"
        style={{
          backgroundImage: `url(${youtubeLinkToThumbnail(video_url)})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
      ></NavLink>
      <div className="card-body">
        <div className="flex flex-grow max-sm:flex-col gap-5">
          <div className="flex flex-grow flex-col pr-2">
            <h2 className="card-title hover:underline hover:text-accent hover:cursor-pointer">
              <NavLink to={`/jeux/${slug}`}>{title}</NavLink>
            </h2>
            <p className="italic hover:underline hover:text-accent hover:cursor-pointer">
              <NavLink to={`/challenges/${challenge_id}`}>{challenge_name}</NavLink>
            </p>
            {rating > 0 ? (
              <span>
                {rating} {rating > 1 ? 'Votes' : 'Vote'}
              </span>
            ) : (
              <span>Aucun vote</span>
            )}
          </div>

          {username && (
            <div className="flex flex-col gap-4 justify-center">
              <div className="flex items-center gap-2">
                <div className="avatar">
                  <div className="ring-primary ring-offset-base-100 w-8 rounded-full ring-2">
                    {user_avatar && <img src={user_avatar} />}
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
          )}
          {listTitle === 'Runs réalisés' && participationId ? <Button onClick={() => deleteParticipation.mutate(participationId)} className="h-5 w-5 p-0"> X </Button> : null}
        </div>
      </div>
    </div>
  );
}
