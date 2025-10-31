import React from 'react'
import { Cpu } from 'lucide-react'
import { Link } from 'react-router-dom'
import { playButtonSound } from './AudioManager'

const Header = () => {
  const handleLinkClick = () => {
    playButtonSound();
  };

  return (
    <header className="bg-black bg-opacity-50 backdrop-filter backdrop-blur-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <Cpu className="text-neon-blue mr-2" />
          <span className="font-retro text-neon-pink text-xl">UX Time Machine</span>
        </div>
        <nav>
          <ul className="flex space-x-4">
            <li><Link to="/" onClick={handleLinkClick} className="text-neon-green hover:text-neon-blue transition-colors font-medium">Home</Link></li>
            <li><Link to="/about" onClick={handleLinkClick} className="text-neon-green hover:text-neon-blue transition-colors font-medium">About</Link></li>
            <li><Link to="/post-job" onClick={handleLinkClick} className="text-neon-green hover:text-neon-blue transition-colors font-medium">Post a Job</Link></li>
            <li><Link to="/admin-login" onClick={handleLinkClick} className="text-neon-green hover:text-neon-blue transition-colors font-medium">Admin</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header