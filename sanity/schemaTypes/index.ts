import category from './category'
import job from './job'           // Add this line
import application from './application'
import user from './User'          // Note: capital U matches your filename

export const schemaTypes = [
  category,
  job,                            // Add this
  application,
  user
]