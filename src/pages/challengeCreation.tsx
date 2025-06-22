import { useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { createChallenge } from '../services/challenges.service';
import { toast } from 'react-toastify';
export default function ChallengeCreation() {
  const [formData, setFormData] = useState({
    title: '',
    rules: '',
    description: '',
  });

  const navigate = useNavigate();
  const location = useLocation();

  // Ajout de GameId
  const { game_id: gameId, slugGame } = location.state;

  const descriptionRef = useRef<HTMLTextAreaElement | null>(null);
  const rulesRef = useRef<HTMLTextAreaElement | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      // pour tester mes variables, je peux me baser sur ça
      [e.target.name]: e.target.value,
    });

    // descriptionRef.current correspond a la reference de l'element textarea description
    if (e.target.name === 'description' && descriptionRef.current) {
      descriptionRef.current.style.height = 'auto';
      descriptionRef.current.style.height = descriptionRef.current.scrollHeight + 'px';
    }
    if (e.target.name === 'rules' && rulesRef.current) {
      rulesRef.current.style.height = 'auto';
      rulesRef.current.style.height = rulesRef.current.scrollHeight + 'px';
    }
  };

  //**Handle pour créer un new challenge
  async function handleCreate(e: React.FormEvent) {
    // Pas de rechargement de la page lors de la soumission
    e.preventDefault();

    if (!formData.title || !formData.rules || !formData.description) {
      toast.error('Veuilez remplir tous les champs.', { theme: 'colored' });
      return;
    }

    // On initialise le message de succès ou erreur adapté

    try {
      const challengeCreation = await createChallenge({
        title: formData.title,
        rules: formData.rules,
        description: formData.description,
        game_id: gameId,
      });

      toast.success(`Ton challenge a bien été crée 🎉: "${challengeCreation.title}"`);
      // On réinitialise le form pour que l'user puisse le remplir de nouveau
      setFormData({ title: '', rules: '', description: '' });

      navigate(`/jeux/${slugGame}`);

    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error('Erreur sur la création du challenge 🫢', { theme: 'colored' });
      }
    }
  }

  return (
    <div className="font-roboto h-full flex flex-col items-center justify-center bg-none w-full">
      <h1 className="text-4xl font-bold mb-7">Créer un défi</h1>
      <form onSubmit={handleCreate} className="flex flex-col items-center w-full">
        <label htmlFor="title" className="text-center font-medium">
          Nom du défi
        </label>

        <input
          type="text"
          placeholder="Nom du défi"
          onChange={handleChange}
          id="title"
          name="title"
          className="bg-white sm:w-[300px] placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
        />

        <label htmlFor="description" className="text-center font-medium">
          Description du défi
        </label>
        <textarea
          ref={descriptionRef}
          onChange={handleChange}
          name="description"
          id="description"
          className="bg-white sm:w-[800px] placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent overflow-hidden hover:border-2 min-h-30 resize-none max-md:w-[90%]"
        ></textarea>

        <label htmlFor="rules" className="text-center font-medium">
          Règles du défi
        </label>
        <textarea
          ref={rulesRef}
          id="rules"
          onChange={handleChange}
          name="rules"
          className="bg-white sm:w-[800px] placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent overflow-hidden hover:border-2  min-h-30 resize-none  max-md:w-[90%]"
        ></textarea>

        <button
          type="submit"
          className="bg-secondary border-2 border-transparent rounded-md p-2 w-30 self-center mt-7 hover:border-accent hover:border-2 hover:cursor-pointer"
        >
          Créer le défi
        </button>
      </form>
    </div>
  );
}
