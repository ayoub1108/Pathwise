/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from '@clerk/nextjs/server'
import { client } from '../../sanity/lib/sanity'
import { redirect } from 'next/navigation'
import ProfileClient from '../../components/ProfileClient'
import { User, Application, PostedJob } from '../../types/profile'

async function getUserData(userId: string) {
  // Get user from Sanity
  const user = await client.fetch(`
    *[_type == "user" && clerkId == $userId][0] {
      _id,
      clerkId,
      firstName,
      lastName,
      email,
      profileImage,
      role,
      headline,
      bio,
      skills,
      companyName,
      companyWebsite,
      companySize,
      industry,
      companyDescription,
      companyLogo
    }
  `, { userId })
  
  // Get applications (jobs user applied for)
  const applications = await client.fetch(`
    *[_type == "application" && applicantId == $userId] | order(createdAt desc) {
      _id,
      status,
      coverLetter,
      createdAt,
      applicantId,
      applicantName,
      applicantEmail,
      applicantPhone,
      job-> {
        _id,
        title,
        company,
        location,
        salaryMin,
        salaryMax,
        jobType,
        workStyle,
        createdAt
      }
    }
  `, { userId })
  
  // Get jobs posted by user
  const postedJobs = await client.fetch(`
    *[_type == "job" && postedBy == $userId] | order(createdAt desc) {
      _id,
      title,
      company,
      location,
      salaryMin,
      salaryMax,
      jobType,
      workStyle,
      createdAt,
      "applicationsCount": count(*[_type == "application" && references(^._id)])
    }
  `, { userId })
  
  // For each posted job, get applicants
  const jobsWithApplicants: PostedJob[] = await Promise.all(
    postedJobs.map(async (job: any) => {
      const applicants = await client.fetch(`
        *[_type == "application" && references($jobId)] | order(createdAt desc) {
          _id,
          applicantId,
          applicantName,
          applicantEmail,
          applicantPhone,
          coverLetter,
          status,
          createdAt,
          cv {
            asset-> {
              url
            }
          }
        }
      `, { jobId: job._id })
      
      return { ...job, applicants }
    })
  )
  
  return { user, applications, postedJobs: jobsWithApplicants }
}

export default async function ProfilePage() {
  const { userId } = await auth()
  
  if (!userId) {
    redirect('/sign-in')
  }
  
  const { user, applications, postedJobs } = await getUserData(userId)
  
  // If user doesn't exist in Sanity yet, create a basic profile
  if (!user) {
    const newUser = await client.create({
      _type: 'user',
      clerkId: userId,
      firstName: '',
      lastName: '',
      email: '',
      role: 'seeker',
      createdAt: new Date().toISOString()
    })
    
    return (
      <ProfileClient 
        user={newUser} 
        applications={applications} 
        postedJobs={postedJobs}
      />
    )
  }
  
  return (
    <ProfileClient 
      user={user} 
      applications={applications} 
      postedJobs={postedJobs}
    />
  )
}