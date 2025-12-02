import React, { useState, useEffect } from 'react';
import { Login } from './components/Login';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { EbookDetail } from './components/EbookDetail';
import { User, ViewState, Ebook } from './types';
import { MOCK_EBOOKS } from './constants';

export default function App() {
  const [view, setView] = useState<ViewState>('login');
  const [user, setUser] = useState<User>({ name: '', isAuthenticated: false });
  const [selectedEbook, setSelectedEbook] = useState<Ebook | null>(null);

  // Check for existing session on mount (simulated)
  useEffect(() => {
    const savedUser = localStorage.getItem('app_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setView('dashboard');
    }
  }, []);

  const handleLogin = (name: string) => {
    const newUser = { name, isAuthenticated: true };
    setUser(newUser);
    localStorage.setItem('app_user', JSON.stringify(newUser));
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser({ name: '', isAuthenticated: false });
    localStorage.removeItem('app_user');
    setView('login');
    setSelectedEbook(null);
  };

  const handleSelectEbook = (ebook: Ebook) => {
    setSelectedEbook(ebook);
    setView('ebook-detail');
  };

  const handleBackToDashboard = () => {
    setSelectedEbook(null);
    setView('dashboard');
  };

  // View Routing
  if (view === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout user={user} onLogout={handleLogout}>
      {view === 'dashboard' && (
        <Dashboard 
          ebooks={MOCK_EBOOKS} 
          onSelectEbook={handleSelectEbook} 
        />
      )}
      {view === 'ebook-detail' && selectedEbook && (
        <EbookDetail 
          ebook={selectedEbook} 
          onBack={handleBackToDashboard} 
        />
      )}
    </Layout>
  );
}