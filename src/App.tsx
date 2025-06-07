import { Route, Routes } from 'react-router';
import Login from './pages/login';
import Signup from './pages/signup';
import NotFound from './pages/404';
import ChallengeCreation from './pages/challengeCreation';

function App() {
  return (
    <div className="w-screen h-screen">
        <Routes>
          <Route path="/" />
          <Route path="/se-connecter" element={<Login />} />
          <Route path="/inscription" element={<Signup />} />
          <Route path="/creer-un-defi" element={<ChallengeCreation />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
    </div>
  );
}


export default App;
