
import React, { useState } from 'react';
import { Mail, KeyRound, Chrome } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [accessCode, setAccessCode] = useState('');
  const [showCodeInput, setShowCodeInput] = useState(false);

  const handleLoginClick = () => {
    // In a real app, you'd validate the code.
    // Here, we just proceed.
    onLogin();
  };
  
  const handleGoogleLogin = () => {
    // Placeholder for Google Login
    onLogin();
  };
  
  const handleEmailLogin = () => {
    // Placeholder for Email Login
    onLogin();
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-background via-gray-900 to-secondary/20">
      <div className="w-full max-w-lg text-center space-y-8">
        <header>
          <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            Anis Generator
          </h1>
          <p className="mt-4 text-lg text-text-secondary">
            The ultimate AI Image Generator for everyone who loves creativity and imagination.
          </p>
        </header>

        <div className="bg-surface/50 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700/50 space-y-4">
          
          {!showCodeInput ? (
             <>
              <p className="text-text-primary font-medium text-lg">Choose your login method</p>
              <div className="space-y-4 pt-2">
                 <button
                    onClick={handleGoogleLogin}
                    className="w-full flex items-center justify-center gap-3 bg-gray-700/50 text-text-primary font-semibold py-3 px-6 rounded-lg hover:bg-gray-700 transition-all duration-300"
                  >
                    <Chrome size={20} />
                    Login with Google
                  </button>
                  <button
                    onClick={handleEmailLogin}
                    className="w-full flex items-center justify-center gap-3 bg-gray-700/50 text-text-primary font-semibold py-3 px-6 rounded-lg hover:bg-gray-700 transition-all duration-300"
                  >
                    <Mail size={20} />
                    Login with Email
                  </button>
                  <button
                    onClick={() => setShowCodeInput(true)}
                    className="w-full flex items-center justify-center gap-3 bg-gray-700/50 text-text-primary font-semibold py-3 px-6 rounded-lg hover:bg-gray-700 transition-all duration-300"
                  >
                    <KeyRound size={20} />
                    Login with Code
                  </button>
              </div>
            </>
          ) : (
            <>
              <p className="text-text-secondary">Enter your Special Access Code —</p>
              <div className="my-6">
                <input
                  type="text"
                  placeholder="🔐 SYED ANIS SHAH 114"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  className="w-full px-4 py-3 bg-background/50 border-2 border-gray-600 rounded-lg text-center text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                />
              </div>
              <button
                onClick={handleLoginClick}
                className="w-full bg-gradient-to-r from-primary to-secondary text-background font-bold py-3 px-6 rounded-lg hover:opacity-90 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Enter Anis Generator
              </button>
               <button onClick={() => setShowCodeInput(false)} className="text-sm text-text-secondary hover:text-primary mt-4">
                Back to other options
              </button>
            </>
          )}

        </div>

        <blockquote className="space-y-4">
            <p className="text-xl italic text-text-primary">
                “Create. Import. Imagine. – With Anis Generator.”
            </p>
        </blockquote>
      </div>
    </div>
  );
};

export default LoginPage;
