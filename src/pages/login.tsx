export function Login() {
    return (
        <div className="flex flex-col h-screen items-center bg-[#350591] justify-center">
            
            <h1 className="text-white text-2xl font-bold mb-7">Se connecter</h1>

            <form className="flex flex-col">
                <label htmlFor="username" className="text-white">Identifiant</label>
                <input type="text" placeholder="Identifiant" className="bg-white rounded-md p-2 text-center mb-7"/>

                <label htmlFor="password" className="text-white">Mot de passe</label>
                <input type="password" placeholder="Mot de passe" className="bg-white rounded-md p-2 text-center mb-7"/>

                <button type="submit" className="text-white bg-[#e2007a] rounded-md p-2 w-30 self-center mt-7">Se connecter</button>
            </form>
            <a href="/forgot-password" className="text-white">Mot de passe oublié?</a>
            <a href="/register" className="text-white">Pas encore inscrit?</a>
        </div>
    );
}