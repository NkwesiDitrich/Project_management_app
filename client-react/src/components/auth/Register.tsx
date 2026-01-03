import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/login.css';

const Register = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { setCurrentUser } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await authApi.register({ email, username, password });
      localStorage.setItem('token', res.data.token);
      setCurrentUser(res.data);
      setErrorMessage(null);
      navigate('/');
    } catch (err: any) {
      setErrorMessage(Array.isArray(err.response?.data) ? err.response.data.join(', ') : 'An error occurred');
    }
  };

  return (
    <div className="login-page">
      <Link to="/">
        <img src="/assets/trello-logo.svg" className="trello-main-logo" alt="Trello" />
      </Link>
      <div className="form-container">
        <div className="login-header">Register to Trello</div>
        {errorMessage && <div className="errors">{errorMessage}</div>}
        <form onSubmit={onSubmit}>
          <input
            type="email"
            placeholder="Email"
            className="login-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Username"
            className="login-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-submit-button">Register</button>
        </form>
        <div className="bottom-form-links">
          <Link to="/login" className="register-link">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
