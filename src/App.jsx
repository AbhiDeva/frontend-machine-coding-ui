import React, { useState } from 'react';
import { DashboardView } from './pages/DashboardView';
import { AuthView } from './pages/Auth';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    agreeToPrivacy: false
  });
  const [user, setUser] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const resetForm = () => {
    setFormData({ username: '', email: '', password: '', agreeToPrivacy: false });
    setShowPassword(false);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ username: formData.username || formData.email.split('@')[0] });
    resetForm();
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (formData.agreeToPrivacy) {
      setUser({ username: formData.username });
      resetForm();
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('login');
    resetForm();
  };

  return user ? (
    <DashboardView user={user} handleLogout={handleLogout} />
  ) : (
    <AuthView
      currentView={currentView}
      formData={formData}
      handleInputChange={handleInputChange}
      showPassword={showPassword}
      setShowPassword={setShowPassword}
      handleLogin={handleLogin}
      handleRegister={handleRegister}
      setCurrentView={setCurrentView}
      resetForm={resetForm}
    />
  );
}

export default App
