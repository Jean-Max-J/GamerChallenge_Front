import { Route, Routes } from 'react-router';
import Login from './pages/login';
import Signup from './pages/signup';
import NotFound from './pages/404';
import ChallengeCreation from './pages/challengeCreation';
import { Home } from './pages/home';
import Header from './components/Header/Header';
import Footer from './components/Footer';
import DetailsJeu from './pages/[slugJeu]';
import Profile from './pages/profile';
import LoadingScreen from './components/LoadingSscreen';
import { useState } from 'react';

function App() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="w-full">
      <Header />

      <main className="min-h-screen flex justify-around flex-col">
        {!isLoading && <LoadingScreen onComplete={() => setIsLoading(true)} />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/se-connecter" element={<Login />} />
          <Route path="/inscription" element={<Signup />} />
          <Route path="/creer-un-defi" element={<ChallengeCreation />} />
          <Route path="/jeux/:slugJeu" element={<DetailsJeu />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
