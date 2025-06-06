export function Signup() {
    return (
        <div className="font-roboto flex flex-col h-screen items-center bg-primary justify-center bg-transparent">
            <h1 className="mb-7 font-heading text-2xl font-bold">Inscription</h1>
            <form className="flex flex-col">
                <label htmlFor="firstname" className="text-white text-center font-medium">Prénom</label>
                <input type="text" placeholder="Prénom" className="bg-white placeholder:text-white text-black border-2 border-transparent rounded-md p-2 text-center mb-7 hover:border-accent hover:border-2 text-left"/>

                <label htmlFor="lastname" className="text-white text-center font-medium">Nom</label>
                <input type="text" placeholder="Nom" className="bg-white placeholder:text-white text-black border-2 border-transparent rounded-md p-2 text-center mb-7 hover:border-accent hover:border-2 text-left"/>

                <label htmlFor="email" className="text-white text-center font-medium">Email</label>
                <input type="email" placeholder="Email" className="bg-white placeholder:text-white text-black border-2 border-transparent rounded-md p-2 text-center mb-7 hover:border-accent hover:border-2 text-left"/>

                <label htmlFor="password" className="text-white text-center font-medium">Mot de passe</label>
                <input type="password" placeholder="Mot de passe" className="bg-white placeholder:text-white text-black border-2 border-transparent rounded-md p-2 text-center mb-7 hover:border-accent hover:border-2 text-left"/>

                <label htmlFor="username" className="text-white text-center font-medium">Pseudo</label>
                <input type="text" placeholder="Pseudo" className="bg-white placeholder:text-white text-black border-2 border-transparent rounded-md p-2 text-center mb-7 hover:border-accent hover:border-2 text-left"/>

                <label htmlFor="confirm-password" className="text-white text-center font-medium">Confirmer le mot de passe</label>
                <input type="password" placeholder="Confirmer le mot de passe" className="bg-white placeholder:text-white text-black border-2 border-transparent rounded-md p-2 text-center mb-7 hover:border-accent hover:border-2 text-left"/>

                <button type="submit" className="text-white bg-secondary border-2 border-transparent rounded-md p-2 w-30 self-center mt-7 hover:border-accent hover:border-2 hover:cursor-pointer">S'inscrire</button>
            </form>
            <a href="/login" className="text-white hover:text-accent">Déjà inscrit?</a>
        </div>
    );
}