import { BrowserRouter, Route, Routes } from 'react-router';
import { Login } from './pages/login';
import Background from './ui/Background';

function App() {
  return (
    <div className="w-screen h-screen">
      <Background />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}


export default App;
