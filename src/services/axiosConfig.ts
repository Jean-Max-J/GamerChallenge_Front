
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
  });

  
axiosConfig.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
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
        
        localStorage.removeItem('token');
            //si on garde une state faudrait pensé a là vidé
            // avec userState(null) par exemple


        // Redirection vers la page de connexion
        window.location.href = '/se-connecter';
      }
  
      return Promise.reject(error);
    }
  );


  
export default axiosConfig;
