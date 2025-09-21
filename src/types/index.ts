export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  status: 'active' | 'paused' | 'closed';
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  description: string;
  requirements: string[];
  postedDate: string;
  deadline: string;
  applicantCount: number;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  jobId: string;
  status: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected' | 'hired';
  resume: string;
  appliedDate: string;
  experience: number;
  skills: string[];
  avatar?: string;
  notes?: string;
}

export interface Interview {
  id: string;
  candidateId: string;
  candidateName: string;
  jobTitle: string;
  type: 'phone' | 'video' | 'onsite';
  date: string;
  time: string;
  interviewer: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  notes?: string;
  rating?: number;
}

export interface Stats {
  totalJobs: number;
  activeJobs: number;
  totalCandidates: number;
  todayInterviews: number;
  monthlyHires: number;
  avgTimeToHire: number;
}