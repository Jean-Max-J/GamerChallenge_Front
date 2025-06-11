import RunList from "../components/Home/RunList";
import {profilePage} from "../data/fullDataset";
import { type IProfile } from "../@types/user";
import { type IRun } from "../@types/run";
import { useState, useEffect } from "react";

export default function Profile() {
    const [profile, setProfile] = useState<IProfile>({
        id: 1,
        firstname: "Biche",
        lastname: "VNR",
        username: "BicheVNR",
        email: "biche.vnr@example.com",
        avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
        age: 20,
        createdAt: new Date()
    });
    const [challengesDone, setChallengesDone] = useState<IRun[]>([]);
    const [challengesCurrent, setChallengesCurrent] = useState<IRun[]>([]);
    const profiles = profilePage.profiles;

    useEffect(() => {
        // ?id check if propertuy id exists on returned object if not return undefined
        setProfile(profiles.find((profile: IProfile) => profile.id === 1) || {
            id: 1,
            firstname: "Biche",
            lastname: "VNR",
            username: "BicheVNR",
            email: "biche.vnr@example.com",
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            age: 20,
            createdAt: new Date()
        });
        setChallengesDone(challengeDoneCards());
        setChallengesCurrent(challengeCurrentCards());
    }, [profile]);
    
    return (
        <div className="flex flex-col justify-center items-center sm:items-start gap-5 mb-7">
            <div className="flex w-full sm:flex flex-col gap-5 sm:flex-row justify-center items-center">
                <div className="flex justify-center flex-col">
                    <label htmlFor="avatar">
                    <img
                        src={profile.avatar}
                        alt="photo de profile"
                        className="w-52 h-52 rounded-full border-2 border-transparent cursor-pointer hover:scale-110 hover:border-accent hover:border-2"
                    />
                    </label>
                    <input
                    type="file"
                    id="avatar"
                    name="avatar"
                    className="hidden"
                    onChange={(e) =>
                    {
                        const file = e.target.files?.[0];
                        if (file)
                        {
                            const imageURL = URL.createObjectURL(file);
                            setProfile({...profile, avatar: imageURL});
                        }
                    }}
                    />
                    <button type="submit" id="profileFormSubmit" className="btn hidden sm:block bg-secondary border-2 border-transparent rounded-md hover:scale-110 p-2 w-30 self-center mt-7 mb-7 hover:border-accent hover:border-2 hover:cursor-pointer">Enregistrer</button>
                </div>
                <form id="profileForm" action="" className="flex flex-col gap-2">
                    <label htmlFor="name" className="hidden sm:block text-center">Nom</label>
                    <input type="text" value={profile.lastname} onChange={(e) => setProfile({...profile, lastname: e.target.value})} name="name" className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2"/>
                    <label htmlFor="firstname" className="hidden sm:block text-center">Prenom</label>
                    <input type="text" value={profile.firstname} onChange={(e) => setProfile({...profile, firstname: e.target.value})} name="firstname" className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2" />
                    <label htmlFor="username" className="hidden sm:block text-center">Username</label>
                    <input type="text" value={profile.username} onChange={(e) => setProfile({...profile, username: e.target.value})} name="username" className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2" />
                    <label htmlFor="age" className="hidden sm:block text-center">Age</label>
                    <input type="number" value={profile.age} onChange={(e) => setProfile({...profile, age: parseInt(e.target.value)})} name="age" className="input input-border no-spinner bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2" />
                    <label htmlFor="email" className="hidden sm:block text-center">Email</label>
                    <input type="email" value={profile.email} onChange={(e) => setProfile({...profile, email: e.target.value})} name="email" className="input input-border bg-white placeholder:text-gray-500 text-black border-2 border-transparent hover:border-accent hover:border-2" />
                    <button type="submit" className="btn sm:hidden bg-secondary border-2 border-transparent rounded-md hover:scale-110 p-2 w-30 self-center mt-7 mb-7 hover:border-accent hover:border-2 hover:cursor-pointer">Enregistrer</button>
                </form>
            </div>
            <div className="flex w-full flex-col sm:flex-row justify-center items-center gap-5">
                <div>
                    <RunList title="Runs réalisés" gradient="var(--tb-gradient)" runs={challengesDone}/>
                </div>
                <div>
                    <RunList title="Runs en cours..." gradient="var(--bt-gradient)" runs={challengesCurrent}/>
                </div>
            </div>
        </div>
    );
}

function challengeDoneCards(): IRun[]
{
      const doneRuns = profilePage.doneRuns;

      return doneRuns.map((run:IRun) => {  
        return {
        id: run.id,
        username:  null,
        title: run.title,
        challenge_name: run.challenge_name,
        game_avatar: run.game_avatar,
        rank: run.rank,
        rating: run.rating,
        video_url: run?.video_url || ""
      }
    });
}

function challengeCurrentCards(): IRun[]
{
      const currentRuns = profilePage.currentRuns;

      return currentRuns.map((run:IRun) => {
      return {
        id: run.id,
        title: run.title,
        username: null,
        challenge_name: run.challenge_name,
        game_avatar: run.game_avatar,
        rank: null,
        rating: run.rating,
        video_url: run?.video_url || ""
      }
    });
}