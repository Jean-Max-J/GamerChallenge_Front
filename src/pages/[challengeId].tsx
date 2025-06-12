import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import type { IChallenge } from '../@types/challenge';
import { getChallengeById } from '../services/data-placeholder';
import {profilePage} from '../data/fullDataset';
import type { IProfile } from '../@types/user';
import {commentaries} from '../data/fullDataset';
import type ICommentary from '../@types/commentary';
import { formatDate } from '../utils/formatDate';
import Button from '../components/button';

export default function ChallengePage() {
  const { challengeId } = useParams();
  const [challenge, setChallenge] = useState<IChallenge | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [comment, setComment] = useState<ICommentary | null>(null);
  const [localCommentaries, setLocalCommentaries] = useState<ICommentary[]>(commentaries);
  const [vote, setVote] = useState<number>(0);
  const [hasVoted, setHasVoted] = useState<boolean>(false);
  const players = profilePage.profiles;

  useEffect(() => {
    async function fetchGame() {
      if (!challengeId) {
        setError('Id Manquant');
        setIsLoading(false);
        return;
      }

      try {
        const challengeData = await getChallengeById(Number(challengeId));
        setChallenge(challengeData);
        setVote(challengeData.votes);
      } catch (err) {
        setError(err + 'Erreur de fetch des donnée du challenge');
      } finally {
        setIsLoading(false);
      }
    }

    fetchGame();
  }, [challengeId]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!challenge) {
    return <div>No game data available</div>;
  }

  return (
    <div className="flex justify-center flex-col gap-12">
      <div className="mx-20 flex flex-col items-center ">
        <section className="flex-4/3">
          <div className="flex flex-col text-center mb-5">
            <h1 className="text-4xl mb-5">{challenge.title}</h1>
            <span className="mb-5">Crée le {formatDate(challenge.createdAt)}</span>
            <div className="flex flex-row items-center justify-center gap-2">
              <img className="w-12 h-12 rounded-full" src={players[1].avatar} />
              <p>
                Par{' '}
                <span className="text-[#e2007a] text-shadow-[0_0_2px_#3bf60d] text-xl">
                  {players[1].username}
                </span>
              </p>
            </div>
          </div>
          <p className="mb-5 text-center">{challenge.description}</p>
        </section>
        <div className="flex flex-row gap-5 mb-6">
          <Button className="self-center w-52 text-lg mt-5">
            Je participe
          </Button>
          <Button className="self-center w-52 text-lg mt-5" onClick={() => submitVote(vote, setVote, hasVoted, setHasVoted)}>
              Voter
          </Button>
        </div>
        <div className="flex flex-row">
          <span>{`🔥 ${vote}`}</span>
        </div>
      </div>
      <div className="mx-20 md:flex md:flex-row h-90 bg-[image:var(--tb-gradient)] overflow-y-auto max-md:text-center">
        <ul className="w-full lg:px-30 py-2 px-4 ">
          {players.map((player: IProfile) => {
            return (
              <li key={player.id} className="border-b border-white py-2">
                <article className="flex max-md:flex-col flex-row justify-between items-center">
                  <div className="sm:w-1/3 max-md:my-2 text-center">
                    <h2>{player.username}</h2>
                  </div>
                  <div className="flex flex-row max-md:flex-col justify-around sm:flex-1 text-center max-md:my-2 items-center">
                    <span>▶ Replay</span>
                    <div className="flex flex-col items-center">
                    👍
                    <span>99 Votes</span>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
      <section className="flex flex-col items-center">
        <h2 className="place-self-center text-4xl !font-(family-name:--font-heading)">
          Commentaires
        </h2>
        <div className="border-1 border-[#3bf60d] bg-[image:var(--bt-gradient)] mx-20 my-5">
          <ul>
            {localCommentaries.map((commentary: ICommentary, index) => {
              return (
                <li
                  key={index}
                  className="border-b-1 border-[#3bf60d] text-[#3bf60d] text-shadow-[0_0_3px_black] p-5 flex flex-row gap-5 md:mx-12 max-md:flex-col "
                >
                  <div className="flex flex-col md:border-r-1 pr-5">
                    <span>{commentary.postedBy}</span>
                    <span>le {formatDate(commentary.postedAt)}</span>
                  </div>
                  <p>{commentary.content}</p>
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
            className="w-full bg-[image:var(--lr-gradient)] border-2 border-transparent rounded-l-2xl h-10 px-4 max-md:rounded-r-2xl hover:border-accent hover:border-2"
            name="content"
            onChange={(e) => setComment({content: e.target.value, postedAt: new Date(), postedBy: profilePage.profiles[0].username})}
            value={comment?.content}
          ></input>
          <button className="btn bg-secondary border-2 border-transparent rounded-r-2xl hover:scale-110 self-center hover:border-accent hover:border-2 hover:cursor-pointer w-52 text-lg mt-5 place-self-center -mx-1">
            Commenter
          </button>
        </form>
      </section>
    </div>
  );

  function submitComment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!comment?.content.trim()) {
      alert('Veuillez entrer un commentaire.');
      return;
    }

    const newComment: ICommentary = {
      content: comment.content,
      postedAt: comment.postedAt,
      postedBy: comment.postedBy,
    };

    setLocalCommentaries((prev) => [...prev, newComment]);
    setComment(null);
  }
}

function submitVote(vote: number, setVote: React.Dispatch<React.SetStateAction<number>>, hasVoted: boolean, setHasVoted: React.Dispatch<React.SetStateAction<boolean>>) {
  if (hasVoted) {
    return;
  }
  setVote(vote + 1);
  setHasVoted(true);
}