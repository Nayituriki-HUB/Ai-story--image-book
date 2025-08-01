import React from 'react';

const SparkleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.863 2.863l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.863 2.863l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.863-2.863l-2.846-.813a.75.75 0 010-1.442l2.846-.813A3.75 3.75 0 007.466 7.89l.813-2.846A.75.75 0 019 4.5zM18 1.5a.75.75 0 01.728.568l.258 1.036a6 6 0 004.406 4.406l1.036.258a.75.75 0 010 1.456l-1.036.258a6 6 0 00-4.406 4.406l-.258 1.036a.75.75 0 01-1.456 0l-.258-1.036a6 6 0 00-4.406-4.406l-1.036-.258a.75.75 0 010-1.456l1.036-.258a6 6 0 004.406-4.406l.258-1.036A.75.75 0 0118 1.5zM16.5 15a.75.75 0 01.712.513l.394 1.183a4.5 4.5 0 003.309 3.309l1.183.394a.75.75 0 010 1.424l-1.183.394a4.5 4.5 0 00-3.309 3.309l-.394 1.183a.75.75 0 01-1.424 0l-.394-1.183a4.5 4.5 0 00-3.309-3.309l-1.183-.394a.75.75 0 010-1.424l1.183-.394a4.5 4.5 0 003.309-3.309l.394-1.183A.75.75 0 0116.5 15z"
      clipRule="evenodd"
    />
  </svg>
);


const Header: React.FC = () => {
  return (
    <header className="p-4 text-center border-b border-slate-700/50 shadow-lg bg-slate-900/70 backdrop-blur-sm sticky top-0 z-20">
      <div className="flex items-center justify-center gap-3">
        <SparkleIcon className="w-6 h-6 text-amber-400" />
        <h1 className="text-xl md:text-2xl font-bold text-slate-100">
          AI Story &amp; Picture Generator
        </h1>
      </div>
      <p className="text-sm text-slate-400 mt-1">
        Your <span className="font-semibold text-amber-300">Premium</span> access to create and save adorable AI-generated pictures with matching stories.
      </p>
    </header>
  );
};

export default Header;