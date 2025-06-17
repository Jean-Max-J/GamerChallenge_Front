import { useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { createChallenge } from '../services/challenges.service';


export default function ChallengeCreation() {
  const [formData, setFormData] = useState({
    name: '',
    rules: '',
  });

  const location = useLocation();
  const { gameName } = location.state;

  const [message, setMessage] = useState('');

  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (e.target.name === 'rules' && textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = textAreaRef.current.scrollHeight + 'px';
    }
  };

  const handleAction = () => {
    setMessage('Défi créé : ' + formData.name + ' pour le jeu ' + gameName);
  };
  return (
    <div className="font-roboto h-full flex flex-col items-center justify-center bg-none">
      <h1 className="text-4xl font-bold mb-7">Créer un défi</h1>
      <form action={handleAction} className="flex flex-col items-center">
        <label htmlFor="name" className="text-center font-medium">
          Nom du défi
        </label>

        <input
          type="text"
          placeholder="Nom du défi"
          onChange={handleChange}
          name="name"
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
  
   // Handle pour créer un new challenge
  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setMessage('');

    try {
      const challengeCreation = await createChallenge({
        title: formData.name,
        rules: formData.rules,
        gameId,
      });

      setMessage(`Ton challenge a bien été crée 🎉: "${challengeCreation.title}"`);

      setFormData({ name: '', rules: '' });
    } catch (err: any) {
      const MessageError = err.response?.data?.message || 'Erreur sur la créatio du challenge 🫢';
      setMessage(`🫢 ${MessageError}`);
    }
    return (
     <div className="font-roboto h-full flex flex-col items-center justify-center bg-none">
       <h1 className="text-4xl font-bold mb-7">
         Créer un défi pour {gameName}
       </h1>
       <form onSubmit={handleCreate} className="flex flex-col items-center">
         {/* … tes champs name & rules … */}
         <button
           type="submit"
           className="bg-secondary rounded-md p-2 mt-7 hover:cursor-pointer"
         >
           Créer le défi
         </button>
       </form>
       {message && <p className="text-center text-white mt-7">{message}</p>}
     </div>
   );
  };


};

 