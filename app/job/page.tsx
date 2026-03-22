import { client } from '../../sanity/lib/sanity'
import JobsList from '../../components/JobList'
import SearchBar from '../../components/Searchbar'
import FiltersBar from '../../components/FiltersBar'

async function getJobs(filters: {
  search?: string
  location?: string
  jobType?: string
  workStyle?: string
  category?: string
}) {
  let query = `*[_type == "job"]`
  const conditions = []
  
  if (filters?.search) {
    conditions.push(`(title match "*${filters.search}*" || company match "*${filters.search}*" || skills[] match "*${filters.search}*")`)
  }
  
  if (filters?.location) {
    conditions.push(`location match "*${filters.location}*"`)
  }
  
  if (filters?.jobType && filters.jobType !== 'Job type') {
    conditions.push(`jobType == "${filters.jobType}"`)
  }
  
  if (filters?.workStyle && filters.workStyle !== 'Remote') {
    conditions.push(`workStyle == "${filters.workStyle}"`)
  }
  
  if (filters?.category && filters.category !== 'Category') {
    conditions.push(`category->name match "*${filters.category}*"`)
  }
  
  if (conditions.length > 0) {
    query = `*[_type == "job" && ${conditions.join(' && ')}]`
  }
  
  const projection = `{
    _id,
    title,
    company,
    location,
    salaryMin,
    salaryMax,
    jobType,
    workStyle,
    experienceLevel,
    description,
    skills,
    category-> {
      name,
      icon,
      color
    },
    "applicationsCount": count(*[_type == "application" && references(^._id)]),
    createdAt
  } | order(createdAt desc)`
  
  try {
    return await client.fetch(query + projection)
  } catch (error) {
    console.error('Error fetching jobs:', error)
    return []
  }
}

async function getCategories() {
  try {
    return await client.fetch(`*[_type == "category"] | order(name asc) { _id, name, icon, color }`)
  } catch (error) {
    return []
  }
}

export default async function JobsPage({
  searchParams
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  const params = await searchParams
  
  const filters = {
    search: params.search,
    location: params.location,
    jobType: params.jobType,
    workStyle: params.workStyle,
    category: params.category
  }
  
  const [jobsData, categoriesData] = await Promise.all([
    getJobs(filters),
    getCategories()
  ])
  
  const jobs = Array.isArray(jobsData) ? jobsData : []
  const categories = Array.isArray(categoriesData) ? categoriesData : []

  return (
    <div style={{
      background: '#1111',
      minHeight: '100vh',
      color: 'white',
      paddingTop: '80px'
    }}>
      <SearchBar />
      <FiltersBar categories={categories} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '24px 20px'
      }}>
        <div style={{
          marginBottom: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ color: '#9ba3a3', fontSize: '14px' }}>
            <strong style={{ color: 'white' }}>{jobs.length}</strong> {jobs.length === 1 ? 'job' : 'jobs'}
          </span>
        </div>

        <JobsList initialJobs={jobs} />
      </div>
    </div>
  )
}