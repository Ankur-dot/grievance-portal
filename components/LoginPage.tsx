
import React, { useState } from 'react';
import { UserRole, User } from '../types';
import { storageService, StoredUser } from '../services/storageService';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

type AuthStep = 'role-selection' | 'login' | 'signup';

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [step, setStep] = useState<AuthStep>('role-selection');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setStep('login');
    setError(null);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulate API delay
    setTimeout(() => {
      if (step === 'signup') {
        // Check if user already exists
        const existingUser = storageService.findUserByEmail(email);
        if (existingUser) {
          setError('An account with this email already exists.');
          setIsLoading(false);
          return;
        }

        // Save new user to "database"
        const newUser: StoredUser = {
          id: Math.random().toString(36).substr(2, 9),
          name: fullName,
          role: selectedRole || 'STUDENT',
          email: email,
          password: password // In a real app, this would be hashed
        };

        storageService.saveUser(newUser);
        setIsLoading(false);
        onLogin({ id: newUser.id, name: newUser.name, role: newUser.role });
      } else {
        // Login Logic
        const user = storageService.findUserByEmail(email);
        
        if (!user) {
          setError('No account found with this email.');
        } else if (user.password !== password) {
          setError('Incorrect password. Please try again.');
        } else if (user.role !== selectedRole) {
          setError(`This account is not registered as a ${selectedRole}.`);
        } else {
          // Success
          setIsLoading(false);
          onLogin({ id: user.id, name: user.name, role: user.role });
          return;
        }
        setIsLoading(false);
      }
    }, 1000);
  };

  const resetFlow = () => {
    setStep('role-selection');
    setSelectedRole(null);
    setEmail('');
    setPassword('');
    setFullName('');
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-indigo-50 p-4">
      <div className="max-w-md w-full space-y-8">
        {/* Logo Section */}
        <div className="flex flex-col items-center text-center">
          <div className="bg-indigo-600 p-4 rounded-2xl shadow-xl mb-4 transform transition-transform hover:scale-110">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 3a10.003 10.003 0 0011 11c0 1.307-.253 2.555-.71 3.704M12 11a10.003 10.003 0 00-11-11c0 3.517 1.009 6.799 2.753 9.571m3.44 2.04l.054-.09" />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">EduResolve</h1>
          <p className="mt-2 text-gray-500 font-medium">Empowering Student Voices with AI</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 transition-all duration-300">
          {step === 'role-selection' && (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <div className="text-center">
                <h2 className="text-xl font-bold text-gray-800">Select Your Portal</h2>
                <p className="text-sm text-gray-500 mt-1">To get started, please choose your role</p>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                <button
                  onClick={() => handleRoleSelect('STUDENT')}
                  className="group flex items-center p-5 bg-gray-50 hover:bg-indigo-600 border border-gray-200 hover:border-indigo-600 rounded-2xl transition-all text-left"
                >
                  <div className="bg-indigo-100 group-hover:bg-indigo-500 p-3 rounded-xl transition-colors">
                    <svg className="w-6 h-6 text-indigo-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-gray-900 group-hover:text-white">Student Portal</p>
                    <p className="text-xs text-gray-500 group-hover:text-indigo-100 italic">Submit & track grievances</p>
                  </div>
                  <svg className="w-5 h-5 ml-auto text-gray-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                <button
                  onClick={() => handleRoleSelect('ADMIN')}
                  className="group flex items-center p-5 bg-gray-50 hover:bg-indigo-600 border border-gray-200 hover:border-indigo-600 rounded-2xl transition-all text-left"
                >
                  <div className="bg-indigo-100 group-hover:bg-indigo-500 p-3 rounded-xl transition-colors">
                    <svg className="w-6 h-6 text-indigo-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-gray-900 group-hover:text-white">Admin Dashboard</p>
                    <p className="text-xs text-gray-500 group-hover:text-indigo-100 italic">Manage and resolve cases</p>
                  </div>
                  <svg className="w-5 h-5 ml-auto text-gray-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {(step === 'login' || step === 'signup') && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-2 mb-2">
                <button 
                  onClick={resetFlow}
                  className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-400"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
                  {selectedRole} PORTAL
                </span>
              </div>

              <div className="text-left">
                <h2 className="text-2xl font-bold text-gray-900">
                  {step === 'login' ? 'Welcome Back' : 'Create Account'}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {step === 'login' ? 'Enter your credentials to continue' : 'Sign up for a new account'}
                </p>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl flex items-start gap-2 animate-in fade-in slide-in-from-top-2">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {error}
                </div>
              )}

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {step === 'signup' && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                    <input 
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                  <input 
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@college.edu"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                  <input 
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    step === 'login' ? 'Login' : 'Sign Up'
                  )}
                </button>
              </form>

              <div className="text-center pt-2">
                <button
                  onClick={() => {
                    setStep(step === 'login' ? 'signup' : 'login');
                    setError(null);
                  }}
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  {step === 'login' ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="text-center space-y-4">
          <p className="text-xs text-gray-400 max-w-xs mx-auto">
            By continuing, you agree to the EduResolve Terms of Service and Privacy Policy.
          </p>
          <div className="flex items-center justify-center gap-4">
             <span className="h-px w-8 bg-gray-200"></span>
             <span className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">AI Powered</span>
             <span className="h-px w-8 bg-gray-200"></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
