import React, { useState, useEffect } from 'react'
import { Zap } from 'lucide-react'
import JobList from './JobList'
import { xanoService } from '../services/xanoService'

function Home() {
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await xanoService.getAllJobs()
        setJobs(response.data)
      } catch (error) {
        console.error('Error fetching jobs:', error)
      }
    }
    fetchJobs()
  }, [])

  const incrementApplyCount = async (jobId: number) => {
    try {
      const job = jobs.find(j => j.id === jobId)
      if (job) {
        const updatedJob = { ...job, applyCount: job.applyCount + 1 }
        await xanoService.updateJob(jobId, updatedJob)
        setJobs(jobs.map(j => j.id === jobId ? updatedJob : j))
      }
    } catch (error) {
      console.error('Error updating apply count:', error)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-retro text-center mb-8 text-glow">
        <Zap className="inline-block mr-2" />
        Retro UX Job Board
      </h1>
      <JobList jobs={jobs} onApply={incrementApplyCount} />
    </div>
  )
}

export default Home