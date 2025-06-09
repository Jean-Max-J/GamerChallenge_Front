import profiles from "../data/profile";

export default function Profile() {
    return (
        <div className="flex flex-col justify-center items-center gap-5">
            <div>
                <img src={profiles[0].avatar} alt="photo de profile" className="w-52 h-52 rounded-full" />
            </div>
            <form action="" className="flex flex-col gap-2">
                <label htmlFor="name" className="hidden sm:block text-center">Nom</label>
                <input type="text" placeholder="Nom" name="name" className="input input-border bg-white placeholder:text-gray-500 text-black sm:placeholder:text-white border-2 border-transparent hover:border-accent hover:border-2"/>
                <label htmlFor="firstname" className="hidden sm:block text-center">Prenom</label>
                <input type="text" placeholder="Prenom" name="firstname" className="input input-border bg-white placeholder:text-gray-500 text-black sm:placeholder:text-white border-2 border-transparent hover:border-accent hover:border-2" />
                <label htmlFor="username" className="hidden sm:block text-center">Username</label>
                <input type="text" placeholder="Username" name="username" className="input input-border bg-white placeholder:text-gray-500 text-black sm:placeholder:text-white border-2 border-transparent hover:border-accent hover:border-2" />
                <label htmlFor="age" className="hidden sm:block text-center">Age</label>
                <input type="number" placeholder="Age" name="age" className="input input-border no-spinner bg-white placeholder:text-gray-500 text-black sm:placeholder:text-white border-2 border-transparent hover:border-accent hover:border-2" />
                <label htmlFor="email" className="hidden sm:block text-center">Email</label>
                <input type="email" placeholder="Email" name="email" className="input input-border bg-white placeholder:text-gray-500 text-black sm:placeholder:text-white border-2 border-transparent hover:border-accent hover:border-2" />
                <button type="submit" className="btn bg-secondary border-2 border-transparent rounded-md p-2 w-30 self-center mt-7 hover:border-accent hover:border-2 hover:cursor-pointer">Enregistrer</button>
            </form>
            <div className="flex flex-row">
            </div>
        </div>
    );
}