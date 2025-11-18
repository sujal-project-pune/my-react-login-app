import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LoginForm from "./components/LoginForm";
import RegistrationForm from "./components/RegistrationForm";
import UserProfileCard from "./components/UserProfileCard";
import "./App.css";

export default function App() {
  const [currentView, setCurrentView] = useState('login'); // 'login', 'register', 'profile'
  const [user, setUser] = useState(null); // User state
  const [registeredUsers, setRegisteredUsers] = useState([]);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    setRegisteredUsers(storedUsers);
  }, []);

  const handleLoginSuccess = (loginData) => {
    const foundUser = registeredUsers.find(u => u.email === loginData.email && u.password === loginData.password);
    if (foundUser) {
      setUser({ email: foundUser.email, username: foundUser.username });
      setCurrentView('profile');
    } else {
      alert('Invalid email or password');
    }
  };

  const handleRegisterSuccess = (registerData) => {
    const newUser = {
      username: registerData.username,
      email: registerData.email,
      password: registerData.password
    };
    const updatedUsers = [...registeredUsers, newUser];
    setRegisteredUsers(updatedUsers);
    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
    setCurrentView('login');
  };

  const renderMainContent = () => {
    switch (currentView) {
      case 'login':
        return <LoginForm onLoginSuccess={handleLoginSuccess} />;
      case 'register':
        return <RegistrationForm onRegisterSuccess={handleRegisterSuccess} />;
      case 'profile':
        return <UserProfileCard user={user} />;
      default:
        return <LoginForm onLoginSuccess={handleLoginSuccess} />;
    }
  };

  return (
    <div className="app">
      <Header setCurrentView={setCurrentView} />
      <main>
        {renderMainContent()}
      </main>
      <Footer />
    </div>
  );
}
