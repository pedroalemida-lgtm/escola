import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home/Home';
import Vitrine from './pages/vitrine/Vitrine';
import Cadastro from './pages/Contato/Cadastro'; 
import Sobre from './pages/Sobre/Sobre';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <nav className="navbar">
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/vitrine" className={({ isActive }) => isActive ? 'active' : ''}>Vitrine</NavLink>
          <NavLink to="/cadastro" className={({ isActive }) => isActive ? 'active' : ''}>Cadastro</NavLink>
          <NavLink to="/sobre" className={({ isActive }) => isActive ? 'active' : ''}>Sobre</NavLink>
        </nav>

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/vitrine" element={<Vitrine />} />
            <Route path="/cadastro" element={<Cadastro />} />
            <Route path="/sobre" element={<Sobre />} />

          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2026 - Guia React Router</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;