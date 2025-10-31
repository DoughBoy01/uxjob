import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Briefcase, Users } from 'lucide-react'
import ApplicationFormModal from './ApplicationFormModal'
import { playButtonSound } from './AudioManager'

interface Job {
  id: number
  title: string
  company: string
  location: string
  salary: string
  description: string
  applyCount: number
}

interface JobListProps {
  jobs: Job[]
  onApply: (jobId: number) => void
}

const JobList: React.FC<JobListProps> = ({ jobs, onApply }) => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [animatedJobs, setAnimatedJobs] = useState<number[]>([])
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])
  const jobBoxRefs = useRef<(HTMLDivElement | null)[]>([])
  const [isMobile, setIsMobile] = useState(false)
  const [focusedJobIndex, setFocusedJobIndex] = useState<number | null>(null)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (!isMobile) {
      // Apply animation to every other job
      const animatedJobIds = jobs.filter((_, index) => index % 2 === 0).map(job => job.id)
      setAnimatedJobs(animatedJobIds)
    } else {
      setAnimatedJobs([])
    }
  }, [jobs, isMobile])

  const handleApply = useCallback((job: Job) => {
    playButtonSound()
    setSelectedJob(job)
    setIsModalOpen(true)
    onApply(job.id)
  }, [onApply])

  const closeModal = () => {
    playButtonSound()
    setIsModalOpen(false)
    setSelectedJob(null)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return

    buttonRefs.current.forEach((button, index) => {
      if (button && animatedJobs.includes(jobs[index].id)) {
        const jobBox = jobBoxRefs.current[index]
        if (!jobBox) return

        const jobBoxRect = jobBox.getBoundingClientRect()
        const buttonRect = button.getBoundingClientRect()

        const mouseX = e.clientX - jobBoxRect.left
        const mouseY = e.clientY - jobBoxRect.top

        const buttonCenterX = buttonRect.left - jobBoxRect.left + buttonRect.width / 2
        const buttonCenterY = buttonRect.top - jobBoxRect.top + buttonRect.height / 2

        const maxMoveX = (jobBoxRect.width - buttonRect.width) / 2
        const maxMoveY = (jobBoxRect.height - buttonRect.height) / 2

        let moveX = (buttonCenterX - mouseX) * 2
        let moveY = (buttonCenterY - mouseY) * 2

        // Constrain the button within the job box
        moveX = Math.max(-maxMoveX, Math.min(maxMoveX, moveX))
        moveY = Math.max(-maxMoveY, Math.min(maxMoveY, moveY))

        button.style.transform = `translate(${moveX}px, ${moveY}px)`
      }
    })
  }

  const handleMouseLeave = () => {
    buttonRefs.current.forEach(button => {
      if (button) {
        button.style.transform = 'translate(0, 0)'
      }
    })
  }

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Enter' && focusedJobIndex !== null && !isMobile) {
      const job = jobs[focusedJobIndex]
      handleApply(job)
    }
  }, [focusedJobIndex, jobs, isMobile, handleApply])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleKeyDown])

  return (
    <div onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job, index) => (
          <div 
            key={job.id} 
            ref={el => jobBoxRefs.current[index] = el}
            className={`bg-black bg-opacity-70 retro-border rounded-lg p-6 transform hover:scale-105 transition-transform duration-200 ${
              focusedJobIndex === index ? 'ring-2 ring-neon-pink' : ''
            }`}
            onMouseEnter={() => setFocusedJobIndex(index)}
            onMouseLeave={() => setFocusedJobIndex(null)}
          >
            <h2 className="text-2xl font-bold text-neon-pink mb-2">{job.title}</h2>
            <p className="text-neon-blue mb-2 font-medium">{job.company}</p>
            <p className="text-neon-green mb-2"><Briefcase className="inline-block mr-2" />{job.location}</p>
            <p className="text-yellow-300 font-semibold mb-2">{job.salary}</p>
            <p className="text-neon-green mb-4">{job.description}</p>
            <div className="flex justify-between items-center relative">
              <button 
                ref={el => buttonRefs.current[index] = el}
                onClick={() => handleApply(job)}
                className={`bg-neon-pink hover:bg-neon-blue text-black font-bold py-2 px-4 rounded transition-all duration-200 ${
                  !isMobile && animatedJobs.includes(job.id) ? 'cursor-none absolute' : ''
                }`}
                style={{
                  left: !isMobile && animatedJobs.includes(job.id) ? '0' : 'auto',
                  top: !isMobile && animatedJobs.includes(job.id) ? '0' : 'auto',
                }}
              >
                APPLY NOW
              </button>
              <div className="flex items-center text-neon-green">
                <Users className="mr-1" size={18} />
                <span>{job.applyCount}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {!isMobile && (
        <div className="text-center mt-4 text-neon-green">
          <p>Hover over a job and press Enter to apply!</p>
        </div>
      )}
      {selectedJob && (
        <ApplicationFormModal
          isOpen={isModalOpen}
          onClose={closeModal}
          jobTitle={selectedJob.title}
        />
      )}
    </div>
  )
}

export default JobList