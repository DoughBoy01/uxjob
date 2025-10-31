import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { xanoService, setAuthToken } from '../services/xanoService'

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await xanoService.login(email, password)
      setAuthToken(response.data.authToken)
      navigate('/admin')
    } catch (error) {
      setError('Invalid email or password')
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-retro text-center mb-8 text-glow">Admin Login</h1>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto">
        <div className="mb-4">
          <label htmlFor="email" className="block text-neon-green mb-2">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black text-neon-green retro-border p-2 rounded"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-neon-green mb-2">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black text-neon-green retro-border p-2 rounded"
            required
          />
        </div>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <button type="submit" className="w-full bg-neon-pink hover:bg-neon-blue text-black font-bold py-2 px-4 rounded transition-colors duration-200">
          Login
        </button>
      </form>
    </div>
  )
}

export default AdminLogin