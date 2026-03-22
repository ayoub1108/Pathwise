import { Rule } from 'sanity'

const jobSchema = {
  name: 'job',
  title: 'Job Posting',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Job Title',
      type: 'string',
      validation: (Rule: Rule) => Rule.required()
    },
    {
      name: 'company',
      title: 'Company Name',
      type: 'string',
      validation: (Rule: Rule) => Rule.required()
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string',
      validation: (Rule: Rule) => Rule.required()
    },
    {
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (Rule: Rule) => Rule.required()
    },
    {
      name: 'salaryMin',
      title: 'Minimum Salary',
      type: 'number'
    },
    {
      name: 'salaryMax',
      title: 'Maximum Salary',
      type: 'number'
    },
    {
      name: 'jobType',
      title: 'Job Type',
      type: 'string',
      options: {
        list: [
          { title: 'Full-time', value: 'full-time' },
          { title: 'Part-time', value: 'part-time' },
          { title: 'Internship', value: 'internship' },
          { title: 'Contract', value: 'contract' }
        ]
      }
    },
    {
      name: 'workStyle',
      title: 'Work Style',
      type: 'string',
      options: {
        list: [
          { title: 'Remote', value: 'remote' },
          { title: 'On-site', value: 'onsite' },
          { title: 'Hybrid', value: 'hybrid' }
        ]
      }
    },
    {
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }]
    },
    {
      name: 'skills',
      title: 'Skills',
      type: 'array',
      of: [{ type: 'string' }]
    },
    {
      name: 'postedBy',
      title: 'Posted By',
      type: 'string'
    },
    {
      name: 'createdAt',
      title: 'Created At',
      type: 'datetime',
      initialValue: () => new Date().toISOString()
    }
  ]
}

export default jobSchema