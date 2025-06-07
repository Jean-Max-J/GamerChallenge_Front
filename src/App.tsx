import { Route, Routes } from 'react-router';
import { Login } from './pages/login';
import { Signup } from './pages/signup';
import Footer from './components/Footer';

function App() {
  return (
    <div className="w-screen h-screen">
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
