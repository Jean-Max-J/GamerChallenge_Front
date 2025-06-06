import { Route, Routes } from 'react-router';
import { Login } from './pages/login';
import { Signup } from './pages/signup';
import { Home } from './pages/home';

function App() {
  return (
    <div className="w-screen h-screen">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/se-connecter" element={<Login />} />
          <Route path="/inscription" element={<Signup />} />
            
        </Routes>
    </div>
  );
}


export default App;
