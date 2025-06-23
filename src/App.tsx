import { Route, Routes } from 'react-router';
import Login from './pages/login';
import Signup from './pages/signup';
import NotFound from './pages/404';
import ChallengeCreation from './pages/challengeCreation';
import { Home } from './pages/home';
import Header from './components/Header/Header';
import Footer from './components/Footer';
import DetailsGame from './pages/[slugGame]';
import Profile from './pages/profile';
import LoadingScreen from './components/LoadingSscreen';
import { useState } from 'react';
import ChallengePage from './pages/[challengeId]';
import { GameList } from './pages/gameList';
import AboutPage from './pages/aboutPage';
import LegalNotice from './pages/legalNotices';
import PrivacyPolicy from './pages/privacyPolicy';
import Contact from './pages/contact';
import ChallengesList from './pages/challengesList';
import { AuthProvider } from './contexts/AuthContext';
import UserProfile from './pages/[username]';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import VerifyAccount from './pages/accountVerification';
import ResetPassword from './pages/resetPassword';
import ForgotPassword from './pages/forgotPassword';
import Leadersboard from './pages/leadersboard';
import { WebSocketProvider } from './contexts/websocketContext';
import GroupsList from './pages/groupsList';
import GroupPage from './pages/[groupId]';
import { ChatProvider } from './contexts/chatContext';

function App() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <AuthProvider>
      <WebSocketProvider>
        <div className="w-full">
          <Header />

          <main className="min-h-screen flex justify-around flex-col">
            {!isLoading && <LoadingScreen onComplete={() => setIsLoading(true)} />}
            <ChatProvider>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/se-connecter" element={<Login />} />
                <Route path="/inscription" element={<Signup />} />
                <Route path="/creer-un-defi" element={<ChallengeCreation />} />
                <Route path="/verification-compte/:token" element={<VerifyAccount />} />
                <Route path="/jeux/:slugGame" element={<DetailsGame />} />
                <Route path="/mot-de-passe-oublie" element={<ForgotPassword />} />
                <Route path="/reinitialisation-mot-de-passe/:token" element={<ResetPassword />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/profile/:username" element={<UserProfile />} />
                <Route path="/challenges/:challengeId" element={<ChallengePage />} />
                <Route path="/a-propos" element={<AboutPage />} />
                <Route path="/mentions-legales" element={<LegalNotice />} />
                <Route path="/politique-de-confidentialites" element={<PrivacyPolicy />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/challenges" element={<ChallengesList />} />
                <Route path="*" element={<NotFound />} />
                <Route path="/jeux" element={<GameList />} />
                <Route path="/classement" element={<Leadersboard />} />
                <Route path="/groupes" element={<GroupsList />} />

                <Route path="/groupes/:groupId" element={<GroupPage />} />
              </Routes>

              <ToastContainer
                pauseOnFocusLoss={false}
                draggable
                closeOnClick
                position="bottom-right"
                autoClose={5000}
              />
            </ChatProvider>
          </main>
          <Footer />
        </div>
      </WebSocketProvider>
    </AuthProvider>
  );
}

export default App;
