import { Route, Routes } from 'react-router';
import Login from './pages/login';
import Signup from './pages/signup';
import NotFound from './pages/404';
import ChallengeCreation from './pages/challengeCreation';
import { Login } from './pages/login';
import { Signup } from './pages/signup';
import { Home } from './pages/home';
import Header from './components/Header/Header';
import Footer from './components/Footer';

function App() {
  return (
    <div className="w-screen h-screen">
      <Header />
      <main className="h-[90%]">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/se-connecter" element={<Login />} />
          <Route path="/inscription" element={<Signup />} />
          <Route path="/creer-un-defi" element={<ChallengeCreation />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
