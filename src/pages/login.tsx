import { useState } from 'react';
import Button from '../components/button';
import { authLogin } from '../services/auth.service';
import { NavLink, useNavigate } from 'react-router';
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

      //on met le user dans le contexte recupere tokens (csrf) et setup le header avec les cookies
      login(user);
      //on refetch le user pour recuperer le user a jour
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
        <label htmlFor="login-email" className="text-white text-center font-medium">
          Votre email
        </label>
        <input
          type="text"
          id="login-email"
          name="login-email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input input-border bg-white placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
        />

        <label htmlFor="login-password" className="text-white text-center font-medium">
          Mot de passe
        </label>
        <input
          id="login-password"
          type="password"
          name="login-password"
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
        to="/mot-de-passe-oublie"
        className="text-accent hover:underline hover:scale-110 hover:text-white italic "
      >
        Mot de passe oublié?
      </NavLink>
      <NavLink
        to="/inscription"
        className="text-accent hover:underline hover:scale-110 hover:text-white italic font-black"
      >
        Pas encore inscrit?
      </NavLink>
    </div>
  );
}
