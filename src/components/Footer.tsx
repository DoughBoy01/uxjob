import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-black bg-opacity-50 backdrop-filter backdrop-blur-lg py-4">
      <div className="container mx-auto px-4 text-center text-neon-green">
        <p>&copy; 1985 UX Time Machine. All rights reserved.</p>
        <p className="mt-2">
          <a href="#" className="hover:text-neon-pink transition-colors">Privacy Policy</a>
          {' | '}
          <a href="#" className="hover:text-neon-pink transition-colors">Terms of Service</a>
        </p>
      </div>
    </footer>
  )
}

export default Footer