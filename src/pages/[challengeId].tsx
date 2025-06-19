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

export default function ChallengePage() {
  const { challengeId } = useParams();
  const [vote, setVote] = useState<number>(0);
  const [participationDescription, setParticipationDescription] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [participationVideoUrl, setParticipationVideoUrl] = useState('');
  const queryClient = useQueryClient();
  const [comment, setComment] = useState('');

  const {
    data: challenge,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['challenge'],
    queryFn: () => getChallengeById(challengeId!),
    enabled: !!challengeId,
  });
  //sert a tout de même verifié si slugGame existe avant de lancer la requete
  //malgrés le non null asertion juste au dessus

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
      if (err.message.includes('400')) toast.warn('Vous avez déjà voté pour ce challenge');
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
  }, [challenge]);

  if (isLoading || error) {
    return <QueryStatusDisplay isLoading={isLoading} error={error} />;
  }

  async function submitParticipation() {
    if (!participationDescription.trim() || !participationVideoUrl.trim()) {
      alert('Veuillez remplir la description et le lien vidéo.');
      return;
    }

    try {
      // ! TODO - Mettre ça dans participation.service.ts dans le dossier services
      const response = await axiosConfig.post('/participation/create', {
        video_url: participationVideoUrl,
        challenge_id: Number(challengeId), // convertit "1" → 1
      });

      if (response.status === 201) {
        alert('Participation enregistrée avec succès !');
        // Réinitialiser les champs et fermer la modal
        setParticipationDescription('');
        setParticipationVideoUrl('');
        setModalOpen(false);
      } else {
        alert("Erreur lors de l'enregistrement de la participation.");
      }
    } catch (error) {
      console.error('Erreur lors de la soumission de la participation:', error);
      alert('Une erreur est survenue. Veuillez réessayer plus tard.');
    }
  }

  return challenge ? (
    <div className="flex justify-center flex-col gap-12">
      {modalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white text-black p-6 rounded-lg max-w-md w-full shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-semibold mb-4">Participer au challenge</h2>

            <label className="block mb-3">
              Description :
              <textarea
                className="w-full border border-gray-300 rounded p-2 mt-1 text-black"
                placeholder="Décrivez votre participation ici..."
                value={participationDescription}
                onChange={(e) => setParticipationDescription(e.target.value)}
                rows={3}
              />
            </label>
            <label className="block mb-4">
              Lien URL de la vidéo :
              <input
                type="url"
                className="w-full border border-gray-300 rounded p-2 mt-1 text-black"
                placeholder="https://votre-lien-de-video.com"
                value={participationVideoUrl}
                onChange={(e) => setParticipationVideoUrl(e.target.value)}
              />
            </label>

            <div className="flex justify-end gap-4">
              <button
                className="btn bg-gray-400 hover:bg-gray-500 text-white rounded px-4 py-2"
                onClick={() => setModalOpen(false)}
              >
                Annuler
              </button>
              <button
                className="btn bg-primary hover:bg-primary-dark text-white rounded px-4 py-2"
                onClick={submitParticipation}
              >
                Soumettre
              </button>
            </div>
          </div>
        </div>
      )}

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
        </section>
        <div className="flex flex-row gap-5 mb-6">
          <Button className="self-center w-52 text-lg mt-5" onClick={() => setModalOpen(true)}>
            Je participe
          </Button>
          <Button
            className="self-center w-52 text-lg mt-5"
            onClick={() => {
              voteMutation.mutate();
            }}
          >
            Voter
          </Button>
        </div>
        <div className="flex flex-row">
          <span>{`🔥 ${vote}`}</span>
        </div>
      </div>
      <div className="mx-20 md:flex md:flex-row h-90 bg-[image:var(--tb-gradient)] overflow-y-auto max-md:text-center">
        <ul className="w-full lg:px-30 py-2 px-4 ">
          {challenge.Participations.map((player) => {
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
                        className="active:scale-120"
                        onClick={() => voteRunMutation.mutate(player.id)}
                      >
                        👍
                      </button>
                      <span>{player.VoteParticipations.length} Votes</span>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
      <section className="flex flex-col items-center px-20">
        <h2 className="place-self-center text-4xl !font-(family-name:--font-heading)">
          Commentaires
        </h2>
        <div className="border-1 border-[#3bf60d] bg-[image:var(--bt-gradient)] mx-20 my-5 w-full">
          <ul>
            {challenge.Comments &&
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
              })}
          </ul>
        </div>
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
      </section>
    </div>
  ) : (
    <div>Challenge non trouvé</div>
  );

  function submitComment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!comment?.trim()) {
      alert('Veuillez entrer un commentaire.');
      return;
    }

    if (!challengeId) {
      alert('Challenge ID manquant.');
      return;
    }
    submitCommentMutation({ challengeId: Number(challengeId), content: comment });
  }
}
