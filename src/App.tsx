import { Route, Routes } from 'react-router';
import { Login } from './pages/login';
import { Signup } from './pages/signup';

function App() {
  return (
    <div className="w-screen h-screen">
        <Routes>
          <Route path="/" />
          <Route path="/se-connecter" element={<Login />} />
          <Route path="/inscription" element={<Signup />} />
        </Routes>
    </div>
  );
}


export default App;
