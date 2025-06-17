
import axios from 'axios';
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
  //on est logout & rediirigé sur la page de connexion
  axiosConfig.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response && error.response.status === 401) {
        console.warn('Token expiré');
        
        window.location.href = '/login'; 
      }
  
      return Promise.reject(error);
    }
  );


  
export default axiosConfig;
