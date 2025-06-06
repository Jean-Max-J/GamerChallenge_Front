import { Route, Routes } from 'react-router';
import { Login } from './pages/login';
import { Signup } from './pages/signup';
import RunList from './components/RunList';

function App() {
  return (
    <div className="w-screen h-screen">
        <Routes>
          <Route path="/" />
          <Route path="/se-connecter" element={<Login />} />
          <Route path="/inscription" element={<Signup />} />
            <Route path="/list" element={<RunList />} />
        </Routes>
    </div>
  );
}


export default App;
