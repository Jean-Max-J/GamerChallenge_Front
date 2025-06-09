export default function ChallengeCreation() {
    return (
        <div className="font-roboto h-full flex flex-col items-center bg-primary justify-center bg-transparent">
            <h1 className="font-heading text-2xl font-bold mb-7">Créer un défi</h1>
            <form action="" className="flex flex-col items-center">
                <label htmlFor="name" className="text-center font-medium">Nom du défi</label>
                <input type="text" placeholder="Nom du défi" className="input input-border bg-white sm:w-[300px] placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"/>

                <label htmlFor="rules" className="text-center font-medium">Règles du défi</label>
                <textarea className="input input-border h-[200px] bg-white sm:w-[800px] placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"></textarea>

                <button type="submit" className="bg-secondary border-2 border-transparent rounded-md p-2 w-30 self-center mt-7 hover:border-accent hover:border-2 hover:cursor-pointer">Créer le défi</button>
            </form>
        </div>
    );
}