import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { setCurrentUser } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await authApi.login({ email, password });
      localStorage.setItem('token', res.data.token);
      setCurrentUser(res.data);
      setErrorMessage(null);
      navigate('/');
    } catch (err: any) {
      setErrorMessage(err.response?.data?.emailOrPassword || 'An error occurred');
    }
  };

  return (
    <div className="login-page">
      <Link to="/">
        <img src="/assets/trello-logo.svg" className="trello-main-logo" alt="Trello" />
      </Link>
      <div className="form-container">
        <div className="login-header">Log in to Trello</div>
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
            type="password"
            placeholder="Password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-submit-button">Sign in</button>
        </form>
        <div className="bottom-form-links">
          <Link to="/register" className="register-link">Sign up for an account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
