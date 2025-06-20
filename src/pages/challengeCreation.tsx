import { useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { createChallenge } from '../services/challenges.service';

export default function ChallengeCreation() {
  const [formData, setFormData] = useState({
    title: '',
    rules: '',
    description: '',
  });

  const location = useLocation();

  // Ajout de GameId
  const { game_id: gameId } = location.state;

  const [message, setMessage] = useState('');

  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      // pour tester mes variables, je peux me baser sur ça
      [e.target.name]: e.target.value,
    });

    if (e.target.name === 'rules' && textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = textAreaRef.current.scrollHeight + 'px';
    }
  };

  //**Handle pour créer un new challenge
  async function handleCreate(e: React.FormEvent) {
    // Pas de rechargement de la page lors de la soumission
    e.preventDefault();
    // On initialise le message de succès ou erreur adapté
    setMessage('');

     if (!formData.title || !formData.rules || !formData.description) {
    setMessage('Veuilez remplir tous les champs.');
    return;
  }

    try {
      const challengeCreation = await createChallenge({
        title: formData.title,
        rules: formData.rules,
        description: formData.description,
        game_id: gameId,
        
      });

      setMessage(`Ton challenge a bien été crée 🎉: "${challengeCreation.title}"`);
      // On réinitialise le form pour que l'user puisse le remplir de nouveau
      setFormData({ title: '', rules: '', description: '' });
    } catch (err: unknown) {
      if (err instanceof Error) {
        const MessageError = err.message || 'Erreur sur la création du challenge 🫢';
        setMessage(`🫢 ${MessageError}`);
      }
    }
  }

  return (
    <div className="font-roboto h-full flex flex-col items-center justify-center bg-none">
      <h1 className="text-4xl font-bold mb-7">Créer un défi</h1>
      <form onSubmit={handleCreate} className="flex flex-col items-center">
        <label htmlFor="title" className="text-center font-medium">
          Nom du défi
        </label>

        <input
          type="text"
          placeholder="Nom du défi"
          onChange={handleChange}
          name="title"
          className="bg-white sm:w-[300px] placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
        />

        <label htmlFor="rules" className="text-center font-medium">
          Règles du défi
        </label>
        <textarea
          ref={textAreaRef}
          onChange={handleChange}
          name="rules"
          className="bg-white sm:w-[800px] placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left overflow-y-auto"
        ></textarea>

        <label htmlFor="rules" className="text-center font-medium">
          Description du défi
        </label>
        <textarea
          ref={textAreaRef}
          onChange={handleChange}
          name="description"
          className="bg-white sm:w-[800px] placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left overflow-y-auto"
        ></textarea>

        <button
          type="submit"
          className="bg-secondary border-2 border-transparent rounded-md p-2 w-30 self-center mt-7 hover:border-accent hover:border-2 hover:cursor-pointer"
        >
          Créer le défi
        </button>
      </form>
      {message && <p className="text-center text-white mt-7">{message}</p>}
    </div>
  );
}
