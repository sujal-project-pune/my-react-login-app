import React from 'react';

const Header = ({ setCurrentView }) => {
  return (
    <header className="header">
      <h1>Login App</h1>
      <nav>
        <button onClick={() => setCurrentView('login')}>Login</button>
        <button onClick={() => setCurrentView('register')}>Register</button>
        <button onClick={() => setCurrentView('profile')}>Profile</button>
      </nav>
    </header>
  );
};

export default Header;
