import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { xanoService } from '../services/xanoService'

const Admin: React.FC = () => {
  const navigate = useNavigate()
  const [submissions, setSubmissions] = useState([])
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await xanoService.getCurrentUser()
      } catch (error) {
        navigate('/admin-login')
      }
    }
    checkAuth()

    const fetchData = async () => {
      try {
        const jobsResponse = await xanoService.getAllJobs()
        setJobs(jobsResponse.data)

        const submissionsPromises = jobsResponse.data.map(job => 
          xanoService.getApplicationsForJob(job.id)
        )
        const submissionsResponses = await Promise.all(submissionsPromises)
        const allSubmissions = submissionsResponses.flatMap(response => response.data)
        setSubmissions(allSubmissions)
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }
    fetchData()
  }, [navigate])

  const handleLogout = () => {
    xanoService.clearAuthToken()
    navigate('/')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-retro text-neon-pink">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-neon-blue hover:bg-neon-pink text-black font-bold py-2 px-4 rounded transition-colors duration-200"
        >
          Logout
        </button>
      </div>
      {/* Rest of the component remains the same */}
    </div>
  )
}

export default Admin