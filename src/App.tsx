import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import About from './components/About'
import AdminLogin from './components/AdminLogin'
import Admin from './components/Admin'
import AudioManager from './components/AudioManager'
import PostJob from './components/PostJob'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <div className="animated-bg"></div>
        <div className="content">
          <AudioManager />
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/post-job" element={<PostJob />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  )
}

export default App