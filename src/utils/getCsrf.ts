export default function getCsrf(name: string): string | null {
    // (^| ) : commence soit au début de la chaine, soit après un espace par exemple : " token" ou "token"
    // name + '=' : correspond exactement au nom du parametre recuperer suivi d'un égal
    // ([^;]+) : capture tous les caractères qui ne sont pas un point-virgule (= la valeur du cookie)
    const match = document.cookie.match(
        new RegExp('(^| )' + name + '=([^;]+)')
    );
    // Si le cookie est trouver en match[2] contient sa valeur ; sinon, on retourne null
    return match ? match[2] : null;
}