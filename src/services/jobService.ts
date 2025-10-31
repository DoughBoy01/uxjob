interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  description: string;
  applyCount: number;
}

class JobService {
  private jobs: Job[] = [
    {
      id: 1,
      title: "Time-Traveling UX Designer",
      company: "Chronos Innovations",
      location: "Multiple Eras",
      salary: "$100k - $150k + temporal benefits",
      description: "Design interfaces for past and future users. Must be comfortable with both steampunk and holographic paradigms.",
      applyCount: 0
    },
    // ... (other initial jobs)
  ];

  private nextId = this.jobs.length + 1;

  getAllJobs(): Job[] {
    return this.jobs;
  }

  addJob(jobData: Omit<Job, 'id' | 'applyCount'>): Job {
    const newJob: Job = {
      ...jobData,
      id: this.nextId++,
      applyCount: 0
    };
    this.jobs.push(newJob);
    return newJob;
  }

  incrementApplyCount(jobId: number): void {
    const job = this.jobs.find(j => j.id === jobId);
    if (job) {
      job.applyCount++;
    }
  }
}

export const jobService = new JobService();