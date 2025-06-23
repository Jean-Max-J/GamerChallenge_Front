import { NavLink, useParams } from 'react-router';
import { getChallengeById } from '../services/challenges.service';
import { formatDate } from '../utils/formatDate';
import Button from '../components/button';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import QueryStatusDisplay from '../components/QueryStatusDisplay';
import { useEffect, useState } from 'react';
import { addVote, addVoteRun } from '../services/votes.service';
import { postComment } from '../services/comments.service';
import { toast } from 'react-toastify';
import type ICommentary from '../@types/commentary';
import { CreateParticipation, UpdateParticipation } from '../services/participation.service';
import VoteDisplay from '../ui/VotesDisplay';
import { useAuth } from '../contexts/AuthContext';
//import { UseAlertFollowers } from '../hooks/alertFollowers';
import { useWebSocket } from '../contexts/websocketContext';

export default function ChallengePage() {
  const { challengeId } = useParams();
  const [vote, setVote] = useState<number>(0);
  const [participationDescription, setParticipationDescription] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [participationVideoUrl, setParticipationVideoUrl] = useState('');
  const queryClient = useQueryClient();
  const [comment, setComment] = useState('');
  const { isAuthenticated, user, refetch } = useAuth();
  //UseAlertFollowers(challengeId);

  const { ready, sendMessage } = useWebSocket();

  const {
    data: challenge,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['challenge', modalOpen],
    queryFn: () => getChallengeById(challengeId!),
    //sert a tout de même verifié si slugGame existe avant de lancer la requete
    //malgrés le non null asertion juste au dessus
    enabled: !!challengeId,
  });


  const voteMutation = useMutation({
    mutationFn: () => addVote(Number(challengeId)),
    onSuccess: () => {
      // Tu peux aussi mettre à jour manuellement le cache :
      queryClient.invalidateQueries({ queryKey: ['challenge'] });
    },
    onError: (err) => {
      if (err.message.includes('400')) toast.warn('Vous avez déjà voté pour ce challenge');
    },
  });

  const voteRunMutation = useMutation({
    mutationFn: (participationId: number) => addVoteRun(participationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['challenge'] });
    },
    onError: (err) => {
      if (err.message.includes('400')) toast.warn('Vous avez déjà voté pour cette participation');
    },
  });

  // On destructure pour permettre de renommer la fonction mutate pour l'appeler directement par ce nouveau nom
  const { mutate: submitCommentMutation } = useMutation({
    // - mutationFn: @fonction à l'exécution de la mutation.
    //   Elle prend un objet contenant challengeId et content, puis appelle postComment pour envoyer la requete POST a l'API.
    mutationFn: ({ challengeId, content }: { challengeId: number; content: string }) => {
      return postComment(challengeId, content);
    },
    // SI la mutation reussi
    //puis, execute un callack
    onSuccess: () => {
      // on remet le comment a zero pour vider le input principalement
      setComment('');
      // Puis on invalide la requete en cache pour pouvoir raffraichir les commentaires
      queryClient.invalidateQueries({ queryKey: ['challenge'] });
    },
    //Si il une erreur lors de lamutation
    onError: (error) => {
      //Console log error
      console.error(error);
      //Puis on lance un toast d'erreur
      toast.error('Erreur commentaire non posté', { theme: 'colored' });
    },
  });

  useEffect(() => {
    if (!challenge) return;
    setVote(challenge.VoteChallenges.length);
    //On envoie un message de notification au serveur à chaque mise à jour du challenge
    if (ready) {
      sendMessage({ type: 'notification', challengeId: challenge.id });
    }
  }, [challenge, ready]);

  if (isLoading || error) {
    return <QueryStatusDisplay isLoading={isLoading} error={error} />;
  }

  async function submitParticipation() {
    // Vérification des champs AVANT l'appel API
    if (!participationDescription.trim() || !participationVideoUrl.trim()) {
      toast.warning('Veuillez remplir la description et le lien vidéo.', { theme: 'colored' });
      return;
    }

    // Validation de l'URL
    const urlPattern = /^https:\/\/.+/;
    if (!urlPattern.test(participationVideoUrl.trim())) {
      toast.warning('Le lien vidéo doit commencer par https://', { theme: 'colored' });
      return;
    }

    // Validation plus stricte de l'URL
    try {
      new URL(participationVideoUrl.trim());
    } catch {
      toast.warning("Le lien vidéo n'est pas une URL valide.", { theme: 'colored' });
      return;
    }

    // Vérification si le user a déjà participé
    const participation = challenge?.Participations.find(
      (participation) => participation.User.id === user?.id,
    );


    try {
      // Si le user a deja participé
      if (participation) {
        // Appel API pour mettre à jour la participation
        const response = await UpdateParticipation(
          participationVideoUrl,
          challengeId ? challengeId : '',
          participationDescription,
          participation.id,
        );
        // Vérification de la réponse
        if (response) {
          toast.success('Participation mise à jour avec succès !');
        } else {
          toast.warning('Erreur lors de la mise à jour de la participation.', { theme: 'colored' });
        }
      }
      else {
        // Si le user n'a pas participé
        // Appel API pour créer la participation
        const response = await CreateParticipation(
          participationVideoUrl,
          challengeId ? challengeId : '',
          participationDescription,
        );

        // Vérification de la réponse
        if (response) {
          toast.success('Participation envoyée avec succès !');
          //On refetch le user pour mettre à jour le nombre de participations
          refetch();
          // if (ws) {
          //   ws.send(JSON.stringify({ type: 'participation', challengeId: challengeId }));
          // }

        } else {
          toast.warning('Erreur lors de la création de la participation.', { theme: 'colored' });
        }
      }
      setModalOpen(false);
      setParticipationDescription('');
      setParticipationVideoUrl('');
    } catch (error) {
      console.error('Erreur lors de la soumission de la participation:', error);
      toast.warning('Une erreur est survenue. Veuillez réessayer plus tard.', { theme: 'colored' });
    }
  }

  return challenge ? (
    <div className="flex justify-center flex-col gap-12">
      <div className="mx-20 flex flex-col items-center">
        <section className="flex-4/3">
          <div className="flex flex-col text-center mb-5">
            <h1 className="text-4xl mb-5">{challenge.title}</h1>
            <span className="mb-5">Crée le {formatDate(new Date(challenge.created_at))}</span>
            <div className="flex flex-row items-center justify-center gap-2">
              <img className="w-12 h-12 rounded-full" src={challenge.User.avatar} />
              <p>
                Par{' '}
                <NavLink
                  to={`/profile/${challenge.User.username}`}
                  className="text-[#e2007a] text-shadow-[0_0_2px_#3bf60d] text-xl hover:text-[#3bf60d] hover:text-shadow-[0_0_2px_#e2007a]"
                >
                  {challenge.User.username}
                </NavLink>
              </p>
            </div>
          </div>
          <p className="mb-5 text-center">{challenge.description}</p>
          {/* whitespace-pre-line permet de garder les retours de ligne */}
          <p className="mb-5 text-left whitespace-pre-line">{challenge.rules}</p>
        </section>
        <div className="grid grid-rows-3 grid-cols-3 gap-5 mb-6">
          <Button
            className="max-md:col-end-3 place-self-center w-52 text-lg mt-5"
            onClick={() => {
              if (!isAuthenticated) {
                toast.error('Veuillez vous connecter', { theme: 'colored' });
                return;
              }
              setModalOpen(true);
            }}
          >
            Je participe
          </Button>

          <Button
            className="max-md:row-start-2 max-md:col-end-3 md:col-start-3 place-self-center w-52 text-lg mt-5"
            onClick={() => {
              {
                if (!isAuthenticated) {
                  toast.error('Veuillez vous connecter', { theme: 'colored' });
                  return;
                }
                voteMutation.mutate();
              }
            }}
          >
            Voter
          </Button>
          <div className="max-md:row-start-3 md:col-start-3 max-md:col-end-3 place-self-center ">
            <VoteDisplay vote={vote} />
          </div>
        </div>
      </div>
      <div className="mx-20 md:flex md:flex-row h-90 bg-[image:var(--tb-gradient)] overflow-y-auto max-md:text-center">
        <ul className="w-full lg:px-30 py-2 px-4 ">
          {challenge.Participations.length > 0 ? (
            challenge.Participations.map((player) => {
              return (
                <li key={player.id} className="border-b border-white py-2">
                  <article className="flex max-md:flex-col flex-row justify-between items-center">
                    <div className="sm:w-1/3 max-md:my-2 text-center">
                      <NavLink to={`/profile/${player.User.username}`}>
                        {player.User.username}
                      </NavLink>
                    </div>
                    <div className="flex flex-row max-md:flex-col justify-around sm:flex-1 text-center max-md:my-2 items-center">
                      <NavLink to={player.video_url}>
                        <span>▶ Replay</span>
                      </NavLink>
                      <div className="flex flex-col items-center">
                        <button
                          className="active:scale-120 hover:scale-150 hover:cursor-pointer"
                          onClick={() => handleVote(player.id)}
                        >
                          👍
                        </button>
                        <span>{player.VoteParticipations.length} Votes</span>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })
          ) : (
            <span className="block text-center my-20">Aucun participant</span>
          )}
        </ul>
      </div>
      <section className="flex flex-col items-center px-20">
        <h2 className="place-self-center text-4xl !font-(family-name:--font-heading)">
          Commentaires
        </h2>
        <div className="border-1 border-[#3bf60d] bg-[image:var(--bt-gradient)] mx-20 my-5 w-full h-70 overflow-auto">
          <ul>
            {challenge.Comments && challenge.Comments.length > 0 ? (
              challenge.Comments.map((comment: ICommentary, index) => {
                return (
                  <li
                    key={index}
                    className="border-b-1 border-[#3bf60d] text-[#3bf60d] text-shadow-[0_0_3px_black] p-5 flex flex-row gap-5 md:mx-12 max-md:flex-col "
                  >
                    <div className="flex flex-col md:border-r-1 pr-5">
                      <span>{comment.User.username}</span>
                      <span>le {formatDate(comment.created_at!)}</span>
                    </div>
                    <p>{comment.content}</p>
                  </li>
                );
              })
            ) : (
              <span className="block  my-20 text-center">
                {' '}
                Aucun commentaire pour le moment...{' '}
              </span>
            )}
          </ul>
        </div>
        {isAuthenticated ? (
          <form
            action=""
            className="flex flex-row w-full px-20 justify-center items-end max-md:flex-col"
            onSubmit={(e) => submitComment(e)}
          >
            <input
              type="text"
              placeholder="Votre commentaire..."
              className="max-sm:w-52 max-sm:place-self-center w-full bg-[image:var(--lr-gradient)] border-2 border-transparent rounded-l-2xl h-10 px-4 max-md:rounded-r-2xl hover:border-accent hover:border-2"
              name="content"
              onChange={(e) => setComment(e.target.value)}
              value={comment}
            ></input>
            <button className="btn bg-secondary border-2 border-transparent rounded-r-2xl hover:scale-110 self-center hover:border-accent hover:border-2 hover:cursor-pointer w-52 text-lg mt-5 place-self-center -mx-1">
              Commenter
            </button>
          </form>
        ) : null}
      </section>
      {modalOpen && (
        <div
          className="fixed inset-0 bg-[rgba(0,0,0,0.4)] flex justify-center items-center z-50"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-[#e2007a] border-2 border-[#3bf60d] drop-shadow-[1px_1px_20px] drop-shadow-[#3bf60d] p-6 rounded-lg max-w-md w-full shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-semibold mb-10">Participer au challenge</h2>

            <label htmlFor="participation-description" className="block mb-10">
              Description :
              <textarea
                id="participation-description"
                name="participation-description"
                className="w-full border rounded p-2 mt-1 border-accent"
                placeholder="Décrivez votre participation ici..."
                value={participationDescription}
                onChange={(e) => setParticipationDescription(e.target.value)}
                rows={3}
              />
            </label>
            <label htmlFor="participation-url" className="block mb-10">
              Lien URL de la vidéo :
              <input
                id="participation-url"
                name="participation-url"
                type="url"
                pattern="https://.+"
                className="w-full border rounded p-2 mt-1 border-accent"
                placeholder="https://votre-lien-de-video.com"
                value={participationVideoUrl}
                onChange={(e) => setParticipationVideoUrl(e.target.value)}
              />
            </label>

            <div className="flex justify-end gap-4">
              <Button
                className="btn !bg-[#1e0947]  transition-all"
                onClick={() => setModalOpen(false)}
              >
                Annuler
              </Button>
              <Button
                className="btn !bg-[#3cf60d]  text-black transition-all"
                onClick={() => { submitParticipation(); setModalOpen(false); }}
              >
                Soumettre
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  ) : (
    <div>Challenge non trouvé</div>
  );

  function submitComment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!comment?.trim()) {
      toast.error('Veuillez entrer un commentaire.', { theme: 'colored' });
      return;
    }

    if (!challengeId) {
      toast.error('Challenge ID manquant (BipBoop vous ne verrez jamais ce message :D).', {
        theme: 'colored',
      });
      return;
    }
    submitCommentMutation({ challengeId: Number(challengeId), content: comment });
  }

  function handleVote(player_id: number) {
    if (!isAuthenticated) {
      toast.error('Veuillez vous connecter pour voter.', { theme: 'colored' });
      return;
    }

    voteRunMutation.mutate(player_id);
  }
}
