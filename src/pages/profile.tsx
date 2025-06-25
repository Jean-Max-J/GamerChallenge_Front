import { type IUser } from '../@types/user';
import { useState, useEffect } from 'react';
import Button from '../components/button';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import FollowList from '../components/FollowList/FollowList';
import RunList from '../components/Home/RunList';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateUser } from '../services/user.service';
import { toast } from 'react-toastify';
import { avatarList } from '../data/avatars';
import ProfileGroupsList from '../components/ProfileGroupsList';


export default function Profile() {
  const queryClient = useQueryClient();
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<IUser | null>(null);
  const [lastname, setLastname] = useState(profile?.lastname);
  const [firstname, setFirstname] = useState(profile?.firstname);
  const [username, setUsername] = useState(profile?.username);
  const [email, setEmail] = useState(profile?.email);
  const [stream, setStream] = useState(profile?.stream);
  const [avatar, setAvatar] = useState(profile?.avatar);
  const [showAvatarSelector, setShowAvatarSelector] = useState(false);
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    if (isLoading) return;

    // Si pas d'user connecté, on redirige vers login
    if (!user || user === null) {
      navigate('/se-connecter');
      return;
    }

    // Sinon on met à jour le profil
    setProfile(user);
    setLastname(user.lastname);
    setFirstname(user.firstname);
    setUsername(user.username);
    setEmail(user.email);
    setAvatar(user.avatar);
    setStream(user.stream)
  }, [user, navigate, isLoading, user?.Participations]);

  const newProfile = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      toast.success('Profil mis à jour !');
      //On invalide la clé de profile pour qu'il refetch
      //Histoire de recuperer le user a jour dans le context
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
    onError: (error) => {
      console.error(error);
      toast.error('Erreur lors de la mise à jour du profil');
    },
  });

  const handleAvatarChange = (avatar: string) => {
    newProfile.mutate({
      ...user,
      avatar,
    });
    setShowAvatarSelector(false);
  };

  return profile ? (
    <div className="flex flex-col justify-center items-center sm:items-start gap-5 mb-7">
      <div className="flex w-full sm:flex flex-col gap-5 sm:flex-row justify-center items-center">
        <div className="flex justify-center flex-col">
          {/* <label htmlFor="profile-avatar"> */}
          <div className="flex-row-reverse flex max-md:flex-col-reverse max-md:items-center">
            <img
              id="profile-avatar"
              src={avatar}
              alt="avatar du profile"
              className="w-52 h-52 rounded-full border-2 border-transparent cursor-pointer hover:scale-110 hover:border-accent hover:border-2"
              onClick={() => setShowAvatarSelector((prev) => !prev)}
            />

            <div
              className={`grid grid-cols-5 max-md:grid-cols-3 gap-4 mt-4 transition-all duration-300 ease-in-out ${
                showAvatarSelector ? 'opacity-100 w-auto' : 'absolute opacity-0 w-0 overflow-hidden'
              }`}
            >
              {avatarList.map((avatar, index) => (
                <button
                  key={index}
                  onClick={() => handleAvatarChange(avatar)}
                  className={`rounded-full border-2 ${
                    avatar === avatar ? 'border-accent' : 'border-transparent'
                  } hover:border-green-500 transition`}
                >
                  <img
                    src={avatar}
                    alt={`Avatar ${index + 1}`}
                    className="w-20 h-20 object-cover rounded-full"
                  />
                </button>
              ))}
            </div>
          </div>
          {/* </label> */}
          {/* <input
            id="profile-avatar"
            type="file"
            id="avatar"
            name="profile-avatar"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const imageURL = URL.createObjectURL(file);
                setAvatar(imageURL);
              }
            }}
          /> */}
          <Button
            type="submit"
            id="profileFormSubmit"
            className="hidden sm:block p-2 w-30 self-center mt-7 mb-7"
            //on attache le bouton au formulaire plus bas
            form="profileForm"
          >
            Enregistrer
          </Button>

        </div>
        <form
          id="profileForm"
          onSubmit={(e) => {
            e.preventDefault();
            newProfile.mutate({
              firstname: firstname,
              lastname: lastname,
              username: username,
              email: email,
              avatar: avatar,
              stream: stream
            });
          }}
          className="flex flex-col gap-2"
        >
          <label htmlFor="profile-lastname" className="hidden sm:block text-center">
            Nom
          </label>
          <input
            type="text"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            name="profile-lastname"
            id="profile-lastname"
            className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2"
          />
          <label htmlFor="profile-firstname" className="hidden sm:block text-center">
            Prenom
          </label>
          <input
            id="profile-firstname"
            type="text"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            name="profile-firstname"
            className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2"
          />
          <label htmlFor="profile-username" className="hidden sm:block text-center">
            Username
          </label>
          <input
            id="profile-username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            name="profile-username"
            className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2"
          />
          <label htmlFor="profile-email" className="hidden sm:block text-center">
            Email
          </label>
          <input
            id="profile-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="profile-email"
            className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2"
          />
          <label htmlFor="profile-stream" className="hidden sm:block text-center">
            Lien de votre stream
            <section className='flex gap-2 flex-row-reverse'>
              <Button
        type="button"
        className={`p-2 w-30 ${isOnline ? '!bg-green-500 text-white' : ''}`}
        onClick={() => setIsOnline((prev) => !prev)}
      >
        {isOnline ? 'Stream en cours' : 'Passer en ligne'}
      </Button>

            <input
            id="profil_stream" 
            type="url"
            value={stream}
            onChange={(e) => setStream(e.target.value)}
            name="profile-video"
            className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2"
             />
             
            </section>
            
          </label>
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
        <section className="md:min-w-[20%] md:max-w-[40%] max-md:mx-auto">
          {user && user.groups && user.groups.length > 0 ? (
            <>
              <h4 className="mb-5 !font-heading text-gray-50 text-xl px-4 bg-[#1E0947] mt-4">
                Liste des groupes:
              </h4>
              <ProfileGroupsList groups={user.groups} />
            </>
          ) : (
            <span className="!font-heading text-gray-50 text-xl px-4 bg-[#1E0947] mt-4">
              Aucun groupe pour le moment
            </span>
          )}
        </section>
      </div>
    </div>
  ) : null;
}
