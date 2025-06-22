import { useState } from 'react';
import Button from '../components/button';
import { authSignUp } from '../services/auth.service';
import { toast } from 'react-toastify';
import { NavLink } from 'react-router';

export default function Signup() {
  const [formData, setFormData] = useState({
    lastname: '',
    firstname: '',
    username: '',
    email: '',
    password: '',
    passwordConfirm: '',
  });

  //Pour rename les nom de champs en français pour la gestion du toast
  const fieldNames: Record<string, string> = {
    lastname: 'Nom',
    firstname: 'Prénom',
    username: 'Pseudo',
    email: 'Email',
    password: 'Mot de passe',
  };

  const handleAction = (e: React.FormEvent) => {
    e.preventDefault();

    // On vérifie que tous les champs sont remplis
    for (const [key, value] of Object.entries(formData)) {
      if (!value.trim()) {
        toast.error(`Le champ "${fieldNames[key] || key}" est requis`, { theme: 'colored' });
        return;
      }
    }

    if (formData.firstname.length < 2 || formData.lastname.length < 2 || formData.username.length < 2) {
      toast.error('Le prénom, le nom et le pseudo doivent contenir au moins 2 caractères', {
        theme: 'colored',
      });
      return;
    }
    authSignUp(formData)
      .then(() => {
        toast.success(
          `Inscription réussie, veuillez vérifier votre email ${formData.email} pour activer votre compte `,
        );
      })
      .catch((error) => {
        // Si plusieurs messages sont envoyés, on les affiche tous (notamment pour les schemas de validation,
        //8char min, une maj, un char special, etc)
        if (error.response?.data?.messages) {
          error.response?.data.messages.forEach((message: string) => {
            toast.error(message, { theme: 'colored' });
          });
        } else {
          const message = error.response?.data?.message
            ? `Inscription échouée : ${error.response.data.message}`
            : error.message
            ? `Inscription échouée : ${error.message}`
            : "Erreur lors de l'inscription, veuillez réessayer.";

          toast.error(message, { theme: 'colored' });
        }
      });
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="font-roboto flex flex-col h-full items-center justify-center bg-transparent">
      <h1 className="mb-7 font-heading text-4xl font-bold">Inscription</h1>
      <form className="flex flex-col mb-7" onSubmit={handleAction}>
        <div className="flex flex-col sm:flex-row sm:gap-7">
          <div className="LeftPart flex flex-col">
            <label htmlFor="lastname" className="text-center font-medium hidden sm:inline-block">
              Nom
            </label>
            <input
              type="text"
              placeholder="Nom"
              onChange={handleChange}
              name="lastname"
              className="input input-border bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
            />

            <label htmlFor="firstname" className="text-center font-medium hidden sm:inline-block">
              Prénom
            </label>
            <input
              type="text"
              placeholder="Prénom"
              onChange={handleChange}
              name="firstname"
              className="input input-border bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
            />

            <label htmlFor="username" className="text-center font-medium hidden sm:inline-block">
              Pseudo
            </label>
            <input
              type="text"
              placeholder="Pseudo"
              onChange={handleChange}
              name="username"
              className="input input-border bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
            />
          </div>

          <div className="RightPart flex flex-col">
            <label htmlFor="email" className="text-center font-medium hidden sm:inline-block">
              Email
            </label>
            <input
              type="email"
              placeholder="Email"
              onChange={handleChange}
              name="email"
              className="input input-border bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
            />

            <label htmlFor="password" className="text-center font-medium hidden sm:inline-block">
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="Mot de passe"
              onChange={handleChange}
              name="password"
              className="input input-border bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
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
              onChange={handleChange}
              name="passwordConfirm"
              className="input input-border bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
            />
          </div>
        </div>

        <Button type="submit" className="p-2 w-30 self-center mt-7">
          S'inscrire
        </Button>
      </form>
      <NavLink
        to="/se-connecter"
        className="text-accent hover:underline hover:scale-110 hover:text-white italic font-black"
      >
        Déjà inscrit?
      </NavLink>
    </div>
  );
}
