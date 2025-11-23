import React, { useState } from 'react';
import { User } from '../types';
import Button from './Button';
import Input from './Input';
import { Activity, ShieldCheck, TrendingUp, Globe } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Signup State
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [udyamId, setUdyamId] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      onLogin({
        id: '1',
        name: 'Monali Pawar',
        email: email,
        companyName: 'Pawar Textiles & Crafts',
        udyamId: 'UDYAM-MH-01-0012345'
      });
      setIsLoading(false);
    }, 1000);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call for registration
    setTimeout(() => {
      onLogin({
        id: Date.now().toString(),
        name: fullName,
        email: email,
        companyName: companyName,
        udyamId: udyamId || undefined
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-50 to-blue-50 p-4">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Left Side - Brand & Info */}
        <div className="bg-primary p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white opacity-10 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-blue-500 opacity-20 blur-2xl"></div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-white rounded-lg shadow-lg">
                 <Activity className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight">MARKETPULSE</h1>
            </div>
            <h2 className="text-2xl font-semibold mb-4">Real-Time AI Trend Radar for Micro-Enterprises</h2>
            <p className="text-violet-100 text-lg leading-relaxed">
              Empower your business with data-driven insights. Detect market shifts, track regulatory changes, and verify opportunities instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 mt-12">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white/10 rounded-lg">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Market Intelligence</h3>
                <p className="text-sm text-violet-200">Track demand spikes and supply gaps in real-time.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white/10 rounded-lg">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Udyam Verified</h3>
                <p className="text-sm text-violet-200">Integrated verification and HSN code mapping.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white/10 rounded-lg">
                <Globe className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Multilingual Support</h3>
                <p className="text-sm text-violet-200">Insights available in regional Indian languages.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form Container */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              {isLoginMode ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-slate-600">
              {isLoginMode 
                ? 'Access your personalized market dashboard.' 
                : 'Join the intelligence network for Micro-Enterprises.'}
            </p>
          </div>

          {isLoginMode ? (
            <form onSubmit={handleLoginSubmit} className="space-y-6">
              <Input 
                label="Email Address" 
                type="email" 
                placeholder="name@company.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
              <Input 
                label="Password" 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
              
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center text-slate-600 cursor-pointer">
                  <input type="checkbox" className="mr-2 rounded text-primary focus:ring-primary" />
                  Remember me
                </label>
                <a href="#" className="text-primary hover:text-violet-700 font-medium">Forgot password?</a>
              </div>

              <Button type="submit" fullWidth disabled={isLoading}>
                {isLoading ? 'Authenticating...' : 'Sign In'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="space-y-4">
              <Input 
                label="Full Name" 
                type="text" 
                placeholder="Your Name" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required 
              />
              <Input 
                label="Email Address" 
                type="email" 
                placeholder="name@company.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
              <Input 
                label="Company Name" 
                type="text" 
                placeholder="Business Name" 
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required 
              />
              <Input 
                label="Udyam ID (Optional)" 
                type="text" 
                placeholder="UDYAM-XX-00-0000000" 
                value={udyamId}
                onChange={(e) => setUdyamId(e.target.value)}
              />
              <Input 
                label="Password" 
                type="password" 
                placeholder="Create a password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />

              <Button type="submit" fullWidth disabled={isLoading}>
                {isLoading ? 'Creating Account...' : 'Register Business'}
              </Button>
            </form>
          )}

          <p className="mt-8 text-center text-sm text-slate-600">
            {isLoginMode ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => {
                setIsLoginMode(!isLoginMode);
                // Clear state when switching if desired, currently keeping for user convenience
              }} 
              className="text-primary font-medium hover:underline focus:outline-none"
            >
              {isLoginMode ? 'Register your MSME' : 'Sign In'}
            </button>
          </p>
          
          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-xs text-center text-slate-400">
              Powered by ShadowHack • Scitech Park
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;