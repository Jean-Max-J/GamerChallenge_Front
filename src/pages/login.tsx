import { useState } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleAction = () => {
    setMessage('Connexion reussie : ' + email);
  };
  return (
    <div className="font-roboto h-full flex flex-col items-center bg-primary justify-center bg-transparent">
      <h1 className="mb-7 font-heading text-2xl font-bold">Se connecter</h1>

      <form className="flex flex-col mb-7" action={handleAction}>
        <label htmlFor="email" className="text-white text-center font-medium">
          Identifiant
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

        <button
          type="submit"
          className="btn bg-secondary border-2 border-transparent rounded-md hover:scale-110 p-2 w-30 self-center mt-7 hover:border-accent hover:border-2 hover:cursor-pointer"
        >
          Se connecter
        </button>
      </form>
      <a href="/forgot-password" className="text-accent hover:underline hover:scale-110 hover:text-white italic ">
        Mot de passe oublié?
      </a>
      <a href="/register" className="text-accent hover:underline hover:scale-110 hover:text-white italic font-black">
        Pas encore inscrit?
      </a>
      {message && <p className="text-center text-white mt-7">{message}</p>}
    </div>
  );
}
