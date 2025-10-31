interface Submission {
  id: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  resume: string;
  submittedAt: Date;
}

class SubmissionService {
  private submissions: Submission[] = [];

  addSubmission(submission: Omit<Submission, 'id' | 'submittedAt'>): Submission {
    const newSubmission: Submission = {
      ...submission,
      id: Date.now().toString(),
      submittedAt: new Date()
    };
    this.submissions.push(newSubmission);
    return newSubmission;
  }

  getAllSubmissions(): Submission[] {
    return this.submissions;
  }

  getSubmissionsByJob(jobTitle: string): Submission[] {
    return this.submissions.filter(sub => sub.jobTitle === jobTitle);
  }
}

export const submissionService = new SubmissionService();