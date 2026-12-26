
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user')) || null;
    } catch {
      return null;
    }
  });

  const [message, setMessage] = useState('Loading...');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    axios.get(
      'https://authentication-system-1-2anr.onrender.com/api/dashboard',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
      .then((response) => {
        const loggedInUser = response.data.user;

        setUser(loggedInUser);
        localStorage.setItem('user', JSON.stringify(loggedInUser));
        setMessage('');
      })
      .catch(() => {
        setMessage('Unable to load dashboard. Please login again.');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1>Welcome to Dashboard!</h1>

        {message && <p>{message}</p>}

        {user && (
          <>
            <h2>
              Hello, {user.username || user.name || 'User'}!
            </h2>
            <p>Email: {user.email}</p>
            <p>You have successfully logged in.</p>
          </>
        )}

        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;
