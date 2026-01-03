import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import './styles/global.css';
import './styles/home.css';

const Home = () => {
  const { currentUser, logout } = useAuth();
  
  return (
    <div className="home-container-wrapper">
      <header className="home-header">
        <Link to="/" className="home-header-home-link">
          <img src="/assets/trello-logo-white.svg" alt="Trello" />
        </Link>
        <div>
          {currentUser ? (
            <>
              <Link to="/boards" className="home-header-login">Boards</Link>
              <button onClick={logout} className="home-header-register" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="home-header-login">Login</Link>
              <Link to="/register" className="home-header-register">Register</Link>
            </>
          )}
        </div>
      </header>

      <div className="home-hero">
        <div className="home-container">
          <div>
            <h1 className="home-title">
              Trello helps teams work more collaboratively and get more done.
            </h1>
            <p className="home-description">
              Trello’s boards, lists, and cards enable teams to organize and
              prioritize projects in a fun, flexible, and rewarding way.
            </p>
          </div>
          <div>
            <img src="/assets/hero.svg" alt="Hero" />
          </div>
        </div>
      </div>

      <div className="home-team">
        <div className="home-container team-container">
          <div>
            <h1 className="home-title">Work with any team</h1>
            <p className="home-description">
              Whether it’s for work, a side project or even the next family vacation,
              Trello helps your team stay organized.
            </p>
          </div>
          <div>
            <img src="/assets/work-with-any-team.png" className="team-image" alt="Team" />
          </div>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
