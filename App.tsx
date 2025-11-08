
import React, { useState, useCallback } from 'react';
import LoginPage from './components/LoginPage';
import MainPage from './components/MainPage';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = useCallback(() => {
    setIsLoggedIn(true);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans">
      {isLoggedIn ? <MainPage /> : <LoginPage onLogin={handleLogin} />}
    </div>
  );
};

export default App;
