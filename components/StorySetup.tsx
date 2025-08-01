import React, { useState } from 'react';

interface LoginProps {
  onLogin: (username: string) => void;
}

const LoginForm: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');

  const canSubmit = username.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canSubmit) {
      onLogin(username.trim());
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 md:-mt-16">
      <div className="w-full max-w-lg text-center">
        <h2 className="text-3xl font-bold text-slate-100 mb-2">AI Story & Picture Generator</h2>
        <p className="text-slate-400 mb-8">Enter a username to start creating. Your stories and pictures will be saved locally in your browser.</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-slate-300 mb-2 text-left">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g., StoryLover99"
              className="w-full bg-slate-800 border border-slate-600/70 rounded-lg py-3 px-4 text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200"
              autoFocus
            />
          </div>
          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full py-3 px-6 bg-amber-600 text-white font-semibold rounded-lg transition-all duration-200 hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-amber-500 disabled:bg-slate-600 disabled:cursor-not-allowed"
            aria-label="Enter Premium Gallery"
          >
            Enter Premium Gallery
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;