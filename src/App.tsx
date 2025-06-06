import { BrowserRouter, Route, Routes } from 'react-router';
import { Login } from './pages/login';

function App() {
  return (
    <div className="w-screen h-screen">
      <BrowserRouter>
        <Routes>
          <Route path="/" />
          <Route path="/se-connecter" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}


export default App;
