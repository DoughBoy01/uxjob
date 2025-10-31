import React from 'react'
import { Zap, Cpu, Monitor } from 'lucide-react'

const About = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-retro text-center mb-8 text-glow">
        <Zap className="inline-block mr-2" />
        About UX Time Machine
      </h1>
      <div className="bg-black bg-opacity-70 retro-border rounded-lg p-6 mb-8">
        <p className="text-neon-green mb-4">
          Welcome to UX Time Machine, where the past meets the future of user experience design!
        </p>
        <p className="text-neon-blue mb-4">
          Our mission is to connect talented UX professionals with the most outrageous and time-bending job opportunities across the multiverse.
        </p>
        <p className="text-neon-pink mb-4">
          Whether you're a time-traveling designer, a psychic user researcher, or a holographic interface architect, we've got the perfect job for you!
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-black bg-opacity-70 retro-border rounded-lg p-6 text-center">
          <Cpu className="text-neon-blue mx-auto mb-4" size={48} />
          <h2 className="text-2xl font-retro text-neon-pink mb-2">Cutting-Edge Tech</h2>
          <p className="text-neon-green">Access to technology from all eras, past and future!</p>
        </div>
        <div className="bg-black bg-opacity-70 retro-border rounded-lg p-6 text-center">
          <Monitor className="text-neon-green mx-auto mb-4" size={48} />
          <h2 className="text-2xl font-retro text-neon-pink mb-2">Infinite Possibilities</h2>
          <p className="text-neon-green">Design for alternate realities and parallel universes!</p>
        </div>
        <div className="bg-black bg-opacity-70 retro-border rounded-lg p-6 text-center">
          <Zap className="text-neon-pink mx-auto mb-4" size={48} />
          <h2 className="text-2xl font-retro text-neon-pink mb-2">Time-Flexible Work</h2>
          <p className="text-neon-green">Work in any era you prefer, past, present, or future!</p>
        </div>
      </div>
      <div className="text-center">
        <p className="text-neon-blue">
          Created by{' '}
          <a
            href="https://www.linkedin.com/in/stephenaris/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon-pink hover:text-neon-green transition-colors underline"
          >
            Stephen Aris
          </a>
        </p>
      </div>
    </div>
  )
}

export default About