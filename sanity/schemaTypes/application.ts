import { Rule } from 'sanity'

const applicationSchema = {
  name: 'application',
  title: 'Job Application',
  type: 'document',
  fields: [
    {
      name: 'job',
      title: 'Job',
      type: 'reference',
      to: [{ type: 'job' }],
      validation: (Rule: Rule) => Rule.required()
    },
    {
      name: 'applicantId',
      title: 'Applicant (Clerk User ID)',
      type: 'string',
      validation: (Rule: Rule) => Rule.required()
    },
    {
      name: 'applicantEmail',
      title: 'Applicant Email',
      type: 'string',
      validation: (Rule: Rule) => Rule.required().email()
    },
    {
      name: 'applicantName',
      title: 'Applicant Name',
      type: 'string',
      validation: (Rule: Rule) => Rule.required()
    },
    {
      name: 'coverLetter',
      title: 'Cover Letter',
      type: 'text',
      validation: (Rule: Rule) => Rule.required()
    },
    {
      name: 'cv',
      title: 'CV/Resume',
      type: 'file',
      options: {
        accept: '.pdf,.doc,.docx'
      },
      validation: (Rule: Rule) => Rule.required()
    },
    {
      name: 'answers',
      title: 'Answers to Custom Questions',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'question',
              title: 'Question',
              type: 'string'
            },
            {
              name: 'answer',
              title: 'Answer',
              type: 'text'
            }
          ]
        }
      ]
    },
    {
      name: 'status',
      title: 'Application Status',
      type: 'string',
      options: {
        list: [
          { title: 'Pending', value: 'pending' },
          { title: 'Reviewed', value: 'reviewed' },
          { title: 'Interview', value: 'interview' },
          { title: 'Rejected', value: 'rejected' },
          { title: 'Accepted', value: 'accepted' }
        ]
      },
      initialValue: 'pending'
    },
    {
      name: 'createdAt',
      title: 'Applied At',
      type: 'datetime',
      initialValue: () => new Date().toISOString()
    }
  ],
  preview: {
    select: {
      title: 'applicantName',
      jobTitle: 'job.title',
      company: 'job.company',
      status: 'status'
    },
    prepare(selection: { title?: string; jobTitle?: string; company?: string; status?: string }) {
      const title = selection.title || 'Anonymous'
      const jobTitle = selection.jobTitle || 'Unknown'
      const company = selection.company || 'Unknown'
      const status = selection.status || 'pending'
      
      return {
        title: title,
        subtitle: jobTitle + ' at ' + company + ' - ' + status
      }
    }
  }
}

export default applicationSchema