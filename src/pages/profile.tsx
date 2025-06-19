import { type IUser } from '../@types/user';
import { useState, useEffect } from 'react';
import Button from '../components/button';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
<<<<<<< HEAD
=======
import FollowList from '../components/FollowList/FollowList';
import RunList from '../components/Home/RunList';
>>>>>>> 96cf9c43977dc6f8666e08bd6cf531618bd4ba63

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<IUser | undefined>(undefined);

  useEffect(() => {
    // Si on est encore en train de charger le user (undefined), on attend
    if (user === undefined) return;

    // Si pas d'user connecté, on redirige vers login
    if (!user) {
      navigate('/se-connecter');
      return;
    }

    // Sinon on met à jour le profil
    setProfile(user);
  }, [user, navigate]);

  return profile ? (
    <div className="flex flex-col justify-center items-center sm:items-start gap-5 mb-7">
      <div className="flex w-full sm:flex flex-col gap-5 sm:flex-row justify-center items-center">
        <div className="flex justify-center flex-col">
          <label htmlFor="avatar">
            <img
              src="https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
              alt="photo de profile"
              className="w-52 h-52 rounded-full border-2 border-transparent cursor-pointer hover:scale-110 hover:border-accent hover:border-2"
            />
          </label>
          {/* <input
            type="file"
            id="avatar"
            name="avatar"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const imageURL = URL.createObjectURL(file);
                setProfile({ ...profile, avatar: imageURL });
              }
            }}
          /> */}
          <Button
            type="submit"
            id="profileFormSubmit"
            className="hidden sm:block p-2 w-30 self-center mt-7 mb-7"
          >
            Enregistrer
          </Button>
        </div>
        <form id="profileForm" action="" className="flex flex-col gap-2">
          <label htmlFor="name" className="hidden sm:block text-center">
            Nom
          </label>
          <input
            type="text"
            value={profile.lastname}
            onChange={(e) => setProfile({ ...profile, lastname: e.target.value })}
            name="name"
            className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2"
          />
          <label htmlFor="firstname" className="hidden sm:block text-center">
            Prenom
          </label>
          <input
            type="text"
            value={profile.firstname}
            onChange={(e) => setProfile({ ...profile, firstname: e.target.value })}
            name="firstname"
            className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2"
          />
          <label htmlFor="username" className="hidden sm:block text-center">
            Username
          </label>
          <input
            type="text"
            value={profile.username}
            onChange={(e) => setProfile({ ...profile, username: e.target.value })}
            name="username"
            className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2"
          />
          {/* <label htmlFor="age" className="hidden sm:block text-center">
            Age
          </label>
          <input
            type="number"
            value={profile.age}
            onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
            name="age"
            className="input input-border no-spinner bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2"
          /> */}
          <label htmlFor="email" className="hidden sm:block text-center">
            Email
          </label>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            name="email"
            className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2"
          />
          <Button type="submit" className="sm:hidden p-2 w-30 self-center mt-7 mb-7">
            Enregistrer
          </Button>
        </form>
      </div>
      <div className="flex w-full flex-col sm:flex-row justify-center items-center gap-5">
        <div>
          {user && user.Participations && user.Participations.length > 0 ? (
            <RunList
              title="Runs réalisés"
              gradient="var(--tb-gradient)"
              runs={user.Participations}
            />
          ) : (
            <span className="!font-heading text-gray-50 text-xl px-4 bg-[#1E0947] mt-4 ">
              Aucune participation pour le moment
            </span>
          )}
        </div>

        <section className="md:min-w-[20%] md:max-w-[40%] max-md:mx-auto">
          {user && user.followings && user.followings.length > 0 ? (
            <>
              <h4 className="mb-5 !font-heading text-gray-50 text-xl px-4 bg-[#1E0947] mt-4">
                List des suivis:
              </h4>
              <FollowList list={user.followings} />
            </>
          ) : (
            <span className="!font-heading text-gray-50 text-xl px-4 bg-[#1E0947] mt-4">
              Aucun follow pour le moment
            </span>
          )}
        </section>
      </div>
    </div>
  ) : null;
}
