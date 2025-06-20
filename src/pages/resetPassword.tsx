import { useState } from 'react';
import Button from '../components/button';
import { toast } from 'react-toastify';
import { useParams } from 'react-router';
import { useNavigate } from 'react-router';
import { authResetPassword } from '../services/auth.service';
import axios from 'axios';

export default function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');

  const { token } = useParams();

  const handleAction = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
        if (password !== passwordConfirm) {
          toast.error('Les mots de passe ne sont pas identiques', { theme: 'colored' });
          return;
        }
        if (!token) {
          navigate('/404');
          return;
        }

        const response = await authResetPassword(token, password);
        
        toast.success(response.message, { theme: 'colored' });
        navigate('/se-connecter');
    } catch (e) {
        if (axios.isAxiosError(e)) {
            if (e.response?.data.messages) {
                e.response?.data.messages.forEach((message: string) => {
                    toast.error(message, { theme: 'colored' });
                });
            }
            else {
                toast.error(e.response?.data.message, { theme: 'colored' });
            }
        }
        else {
          toast.error((e as Error).message, { theme: 'colored' });
        }
    }
  };
  return (
    <div className="font-roboto h-full flex flex-col items-center justify-center bg-transparent">
      <h1 className="mb-7 font-heading text-4xl font-bold">Réinitialisation du mot de passe</h1>

      <form className="flex flex-col mb-7" onSubmit={handleAction}>

        <label htmlFor="password" className="text-white text-center font-medium">
          Mot de passe
        </label>
        <input
          type="password"
          name="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input input-border bg-white placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
        />

        <label
              htmlFor="passwordConfirm"
              className="text-center font-medium hidden sm:inline-block"
            >
              Confirmer le mot de passe
            </label>
            <input
              type="password"
              placeholder="Confirmer le mot de passe"
              onChange={(e) => setPasswordConfirm(e.target.value)}
              name="passwordConfirm"
              className="input input-border bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
            />
        <Button type="submit" className="p-2 w-30 self-center mt-7">
          Réinitialiser
        </Button>
      </form>
    </div>
  );
}
