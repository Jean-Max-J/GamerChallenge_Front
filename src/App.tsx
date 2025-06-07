import { Route, Routes } from 'react-router';
import Login from './pages/login';
import Signup from './pages/signup';
import NotFound from './pages/404';
import { Login } from './pages/login';
import { Signup } from './pages/signup';
import Header from './components/Header/Header';
import Footer from './components/Footer';

function App() {
  return (
    <div className="w-screen h-screen">
      <Header />
      <main className="h-[90%]">
        <Routes>
          <Route path="/" />
          <Route path="/se-connecter" element={<Login />} />
          <Route path="/inscription" element={<Signup />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Routes>
        <Route path="/" />
        <Route path="/se-connecter" element={<Login />} />
        <Route path="/inscription" element={<Signup />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
