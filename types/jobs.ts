export interface Job {
  _id: string
  title: string
  company: string
  location: string
  salaryMin?: number
  salaryMax?: number
  jobType: string
  workStyle: string
  experienceLevel?: string
  description: unknown[]
  skills?: string[]
  category?: {
    name: string
    icon?: string
    color?: string
  }
  postedBy?: {
    firstName: string
    lastName: string
    profileImage?: unknown
  }
  applicationsCount?: number
  createdAt: string
}

export interface Category {
  _id: string
  name: string
  icon?: string
  color?: string
}