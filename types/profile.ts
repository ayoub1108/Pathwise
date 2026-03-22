/* eslint-disable @typescript-eslint/no-explicit-any */
export interface User {
  _id: string
  clerkId: string
  firstName: string
  lastName: string
  email: string
  profileImage?: string
  role: string
  headline?: string
  bio?: string
  skills?: string[]
  companyName?: string
  companyWebsite?: string
  companySize?: string
  industry?: string
  companyDescription?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  companyLogo?: any
}

export interface Job {
  _id: string
  title: string
  company: string
  location: string
  salaryMin?: number
  salaryMax?: number
  jobType: string
  workStyle: string
  createdAt: string
  applicationsCount?: number
}

export interface Application {
  _id: string
  job: Job
  status: string
  createdAt: string
  coverLetter?: string
}

export interface PostedJob extends Job {
  applicants?: Applicant[]
}

export interface Applicant {
  applicantId: any
  _id: string
  applicantName: string
  applicantEmail: string
  applicantPhone?: string
  coverLetter: string
  status: string
  createdAt: string
  cv?: {
    asset?: {
      url: string
    }
  }
}