import axios from 'axios';

const XANO_BASE_URL = 'https://x8ki-letl-twmt.n7.xano.io/api:YOUR_API_KEY';

const xanoApi = axios.create({
  baseURL: XANO_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const setAuthToken = (token: string) => {
  xanoApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
};

export const clearAuthToken = () => {
  delete xanoApi.defaults.headers.common['Authorization'];
};

export const xanoService = {
  // Jobs
  getAllJobs: () => xanoApi.get('/jobs'),
  getJob: (id: number) => xanoApi.get(`/jobs/${id}`),
  createJob: (jobData: any) => xanoApi.post('/jobs', jobData),
  updateJob: (id: number, jobData: any) => xanoApi.put(`/jobs/${id}`, jobData),
  deleteJob: (id: number) => xanoApi.delete(`/jobs/${id}`),

  // Applications
  submitApplication: (applicationData: any) => xanoApi.post('/applications', applicationData),
  getApplicationsForJob: (jobId: number) => xanoApi.get(`/applications?job_id=${jobId}`),

  // Authentication
  login: (email: string, password: string) => xanoApi.post('/auth/login', { email, password }),
  signup: (userData: any) => xanoApi.post('/auth/signup', userData),
  getCurrentUser: () => xanoApi.get('/auth/me'),

  // Payments
  createPaymentIntent: (amount: number) => xanoApi.post('/create-payment-intent', { amount }),
};