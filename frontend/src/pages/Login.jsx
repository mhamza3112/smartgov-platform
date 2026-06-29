import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const response = await fetch('http://localhost:4000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    if (response.ok) {
      login(data.user, data.token);
      navigate('/');
    } else {
      alert(data.message || 'Login failed');
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '420px' }}>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: 'block', width: '100%', marginBottom: '1rem', padding: '0.75rem' }} placeholder="Email" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} style={{ display: 'block', width: '100%', marginBottom: '1rem', padding: '0.75rem' }} placeholder="Password" type="password" />
        <button style={{ width: '100%', padding: '0.75rem' }} type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default Login;
