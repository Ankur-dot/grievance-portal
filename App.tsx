
import React, { useState, useEffect } from 'react';
import { UserRole, Grievance, User } from './types';
import { storageService } from './services/storageService';
import Layout from './components/Layout';
import StudentPortal from './components/StudentPortal';
import AdminPortal from './components/AdminPortal';
import LoginPage from './components/LoginPage';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [grievances, setGrievances] = useState<Grievance[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const loaded = storageService.getGrievances();
    setGrievances(loaded);
    setIsInitialized(true);
  }, []);

  const handleLogin = (authenticatedUser: User) => {
    setUser(authenticatedUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleNewGrievance = (g: Grievance) => {
    setGrievances(prev => [g, ...prev]);
  };

  const handleUpdateGrievance = (updated: Grievance) => {
    storageService.updateGrievance(updated);
    setGrievances(prev => prev.map(g => g.id === updated.id ? updated : g));
  };

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <Layout 
      userRole={user.role} 
      userName={user.name} 
      onLogout={handleLogout}
    >
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Welcome back, {user.name}
        </h1>
        <p className="text-gray-500 mt-1">
          {user.role === 'STUDENT' 
            ? 'Voice your concerns and track their progress in real-time.' 
            : 'Operational overview and grievance management dashboard.'}
        </p>
      </div>

      {user.role === 'STUDENT' ? (
        <StudentPortal 
          grievances={grievances} 
          onNewGrievance={handleNewGrievance} 
          studentId={user.id} 
        />
      ) : (
        <AdminPortal 
          grievances={grievances} 
          onUpdateGrievance={handleUpdateGrievance} 
        />
      )}
    </Layout>
  );
};

export default App;
