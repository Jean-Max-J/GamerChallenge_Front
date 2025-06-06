export default function Signup() {
    return (
        <div className="font-roboto flex flex-col h-full items-center bg-primary justify-center bg-transparent">
            <h1 className="mb-7 font-heading text-2xl font-bold">Inscription</h1>
            <form className="flex flex-col">
                <div className="flex flex-col sm:flex-row sm:gap-7">
                    <div className="LeftPart flex flex-col">
                    <label htmlFor="name" className="text-white text-center font-medium hidden sm:inline-block">Nom</label>
                    <input type="text" placeholder="Nom" className="bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 text-center mb-7 hover:border-accent hover:border-2 text-left"/>

                    <label htmlFor="firstname" className="text-white text-center font-medium hidden sm:inline-block">Prénom</label>
                    <input type="text" placeholder="Prénom" className="bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 text-center mb-7 hover:border-accent hover:border-2 text-left"/>

                    <label htmlFor="username" className="text-white text-center font-medium hidden sm:inline-block">Pseudo</label>
                    <input type="text" placeholder="Pseudo" className="bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 text-center mb-7 hover:border-accent hover:border-2 text-left"/>
                    </div>

                    <div className="RightPart flex flex-col">
                    <label htmlFor="email" className="text-white text-center font-medium hidden sm:inline-block">Email</label>
                    <input type="email" placeholder="Email" className="bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 text-center mb-7 hover:border-accent hover:border-2 text-left"/>

                    <label htmlFor="password" className="text-white text-center font-medium hidden sm:inline-block">Mot de passe</label>
                    <input type="password" placeholder="Mot de passe" className="bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 text-center mb-7 hover:border-accent hover:border-2 text-left"/>

                    <label htmlFor="passwordConfirm" className="text-white text-center font-medium hidden sm:inline-block">Confirmer le mot de passe</label>
                    <input type="password" placeholder="Confirmer le mot de passe" className="bg-white placeholder:text-gray-500 sm:placeholder:text-white text-black border-2 border-transparent rounded-md p-2 text-center mb-7 hover:border-accent hover:border-2 text-left"/>
                    </div>
                </div>

                <button type="submit" className="text-white bg-secondary border-2 border-transparent rounded-md p-2 w-30 self-center mt-7 hover:border-accent hover:border-2 hover:cursor-pointer">S'inscrire</button>
            </form>
            <a href="/login" className="text-white hover:text-accent">Déjà inscrit?</a>
        </div>
    );
}