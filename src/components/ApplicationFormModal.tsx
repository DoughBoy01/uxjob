import React, { useState } from 'react'
import { X } from 'lucide-react'
import { xanoService } from '../services/xanoService'

interface ApplicationFormModalProps {
  isOpen: boolean
  onClose: () => void
  jobTitle: string
  jobId: number
}

const ApplicationFormModal: React.FC<ApplicationFormModalProps> = ({ isOpen, onClose, jobTitle, jobId }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    resume: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prevState => ({ ...prevState, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const submission = await xanoService.submitApplication({
        job_id: jobId,
        ...formData
      })
      console.log('Application submitted:', submission)
      setSubmitted(true)
    } catch (error) {
      console.error('Error submitting application:', error)
    }
  }

  const handleClose = () => {
    setSubmitted(false)
    onClose()
  }

  if (!isOpen) return null

  // Rest of the component remains the same
}

export default ApplicationFormModal