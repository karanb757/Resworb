
import React from 'react';
import { Link } from 'react-router-dom';

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
      <div className="h-8 w-8 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center cosmic-glow">
        <div className="h-4 w-4 rounded-sm bg-primary-foreground transform rotate-45"></div>
      </div>
      <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        Resworb
      </span>
    </Link>
  );
};

export default Logo;
