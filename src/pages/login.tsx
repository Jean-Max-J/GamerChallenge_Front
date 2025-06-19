import { useState } from 'react';
import Button from '../components/button';
import { authLogin } from '../services/auth.service';
<<<<<<< HEAD
import { useNavigate } from 'react-router';
=======
import { NavLink, useNavigate } from 'react-router';
>>>>>>> 96cf9c43977dc6f8666e08bd6cf531618bd4ba63
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login, refetch } = useAuth();

  const handleAction = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      //on se co vers la backend
      const { user } = await authLogin({ email, password });

      //ensuite on utilise celle du contexte pour mettre le login dans le local
      login(user);
      await (refetch() as unknown as Promise<void>);
      //et on est redirect vers la page profile
      navigate('/profile');
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <div className="font-roboto h-full flex flex-col items-center justify-center bg-transparent">
      <h1 className="mb-7 font-heading text-4xl font-bold">Se connecter</h1>

      <form className="flex flex-col mb-7" onSubmit={handleAction}>
        <label htmlFor="email" className="text-white text-center font-medium">
          Votre email
        </label>
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input input-border bg-white placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
        />

        <label htmlFor="password" className="text-white text-center font-medium">
          Mot de passe
        </label>
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input input-border bg-white placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
        />

        <Button type="submit" className="p-2 w-30 self-center mt-7">
          Se connecter
        </Button>
      </form>
      <NavLink
        to="/forgot-password"
        className="text-accent hover:underline hover:scale-110 hover:text-white italic "
      >
        Mot de passe oublié?
      </NavLink>
      <NavLink
        to="/register"
        className="text-accent hover:underline hover:scale-110 hover:text-white italic font-black"
      >
        Pas encore inscrit?
      </NavLink>
    </div>
  );
}
