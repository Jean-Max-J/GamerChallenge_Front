import Button from '../components/button';
import axiosConfig from '../services/axiosConfig';
import { useState } from 'react';
import { toast } from 'react-toastify';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');

  const handleAction = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error('Le champ "Email" est requis', { theme: 'colored' });
      return;
    }

    // On doit laisser le try catch sinon, en cas d'erreur
    try {
      await axiosConfig.post('/forgot-password', { email });

    } catch {
      // On ne fait rien car on ne veut pas que l'utilisateur test tous les emails
      //pour en trouver un qui fonctionne
    }
     toast.info('Si l\'email est correct, un email va vous être envoyé, veuillez vérifier votre email', { theme: 'colored' });
  }
  return (
    <div className="font-roboto h-full flex flex-col items-center justify-center bg-transparent">
      <h1 className="mb-7 font-heading text-4xl font-bold">Mot de passe oublié</h1>

      <form className="flex flex-col mb-7" onSubmit={handleAction}>
        <label htmlFor="email" className="text-white text-center font-medium">
          Votre email
        </label>
        <input
          type="text"
          name="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input input-border bg-white placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
        />

        <Button type="submit" className="p-2 w-30 self-center mt-7">
          Envoyer
        </Button>
      </form>
    </div>
  );
}
