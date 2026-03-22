import { Rule } from 'sanity'

type SanityDocument = {
  role?: string;
}

const userSchema = {
  name: 'user',
  title: 'User',
  type: 'document',
  fields: [
    {
      name: 'clerkId',
      title: 'Clerk User ID',
      type: 'string',
      validation: (Rule: Rule) => Rule.required(),
      readOnly: true
    },
    {
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule: Rule) => Rule.required().email(),
      readOnly: true
    },
    {
      name: 'firstName',
      title: 'First Name',
      type: 'string',
      validation: (Rule: Rule) => Rule.required(),
      readOnly: true
    },
    {
      name: 'lastName',
      title: 'Last Name',
      type: 'string',
      validation: (Rule: Rule) => Rule.required(),
      readOnly: true
    },
    {
      name: 'profileImage',
      title: 'Profile Image',
      type: 'image',
      options: {
        accept: 'image/*',
        hotspot: true
      },
      readOnly: true
    },
    {
      name: 'role',
      title: 'Role',
      type: 'string',
      options: {
        list: [
          { title: 'Job Seeker', value: 'seeker' },
          { title: 'Employer', value: 'employer' }
        ]
      },
      validation: (Rule: Rule) => Rule.required()
    },
    {
      name: 'headline',
      title: 'Professional Headline',
      type: 'string',
      hidden: ({ document }: { document: SanityDocument }) => document?.role !== 'seeker'
    },
    {
      name: 'bio',
      title: 'Bio / Summary',
      type: 'text',
      rows: 4,
      hidden: ({ document }: { document: SanityDocument }) => document?.role !== 'seeker'
    },
    {
      name: 'skills',
      title: 'Skills',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags'
      },
      hidden: ({ document }: { document: SanityDocument }) => document?.role !== 'seeker'
    },
    {
      name: 'companyName',
      title: 'Company Name',
      type: 'string',
      hidden: ({ document }: { document: SanityDocument }) => document?.role !== 'employer'
    },
    {
      name: 'savedJobs',
      title: 'Saved Jobs',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'job' }] }],
      hidden: ({ document }: { document: SanityDocument }) => document?.role !== 'seeker'
    },
    {
      name: 'createdAt',
      title: 'Created At',
      type: 'datetime',
      initialValue: () => new Date().toISOString()
    }
  ],
  preview: {
    select: {
      title: 'firstName',
      subtitle: 'email',
      role: 'role',
      media: 'profileImage'
    },
    prepare(selection: { title?: string; subtitle?: string; role?: string; media?: unknown }) {
      const title = selection.title || 'No name'
      const subtitle = selection.subtitle || 'No email'
      const role = selection.role || ''
      
      return {
        title: title,
        subtitle: subtitle + ' - ' + (role === 'seeker' ? 'Job Seeker' : 'Employer'),
        media: selection.media
      }
    }
  }
}

export default userSchema