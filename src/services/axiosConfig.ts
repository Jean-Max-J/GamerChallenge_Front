import { toast } from 'react-toastify';
import axios from 'axios';
import { getIsAuthenticated } from '../utils/isAuthenthicated';
//on crée une instance pour lui definir l'url d'origine
//l'idéal serait la stocké dans un .env ou autre avec:
// API_URL=http://localhost:3000 par exemple 

const axiosConfig = axios.create({
    baseURL: 'http://localhost:3000',
    //si pas de réponse dans les 5sec, la requête échoue
    timeout: 5000,
    headers: {
      'Content-Type': 'application/json',
    },
    withCredentials: true,
  });

  
axiosConfig.interceptors.request.use(
    (config) => {
      // Les cookies sont stocké dans document.cookie ressemble a : "csrfToken=abc123; accessToken=xyz456; theme=dark"
      // Donc on split par ;
      // Puis on trouve le cookie qui commence par csrfToken=
      // Puis on split par = pour avoir le token
      // Si on trouve pas de token, on met une string vide
      const csrfToken = document.cookie.split(';').find((cookie) => cookie.startsWith('csrfToken='))?.split('=')[1] || '';
      if (csrfToken && ["POST", "PUT", "DELETE"].includes(config.method || '')) {
        config.headers['X-CSRF-TOKEN'] = csrfToken;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // intercepteur de réponse, si le token est expiré 
  //on essaie de rafraichir le token
  
  //si le rafraichissement echoue
  //on est logout & rediirigé sur la page de connexion
  axiosConfig.interceptors.response.use(
    (response) => response,
    async (error) => {
      // On récupère la requête originale
      const originalRequest = error.config;

      // On vérifie si le statut est 401 et si la requête n'a pas déjà été retry !- On ignire aussi la requete du refresh token sinon cela crée des request a l'infini
      if (error.response && error.response.status === 401 && !originalRequest._retry && !originalRequest.url?.includes('/refreshToken')) {


        // On marque la requête comme retry
        originalRequest._retry = true;
       
        try {

          if (!getIsAuthenticated() && originalRequest.url.includes('/user/me')) {
            // On verifie le flag d'authenthification, Si pas authenthifié on stop directe et envoi une erreur vide
            // Pour passé au catch
            return Promise.reject(error);
          }

          // On essaie de rafraichir le token
          await axiosConfig.post('/refreshToken',
            {},
            {withCredentials: true}
          );
          // On relance la requête originale
          return axiosConfig(originalRequest);
        } catch (error) {
          console.error(error);


          if (originalRequest.url.includes('/follow')) {
            toast.error("Vous devez être connecté pour suivre quelqu’un.", {theme:"colored"});
          } else if (originalRequest.url.includes('/voteParticipation')) {
            toast.error("Connectez-vous pour voter pour cette participation.", {theme:"colored"});
          }  else if (originalRequest.url.includes('/voteChallenge')) {
            toast.error("Connectez-vous pour voter pour ce challenge.", {theme:"colored"})
          }else if (originalRequest.url.includes('/profile')) {
            toast.error("Session expirée. Rechargez la page.", {theme:"colored"});}
            else if (originalRequest.url.includes('/login')) {
              toast.error("Erreurs dans les informations. Verifier votre email et votre mot de passe", {theme:"colored"});
          } else {
            toast.error("Session expirée. Veuillez vous reconnecter.", {theme:"colored"});
          }
        }
      }
  
      return Promise.reject(error);
    }
  );


  
export default axiosConfig;
