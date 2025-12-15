import type { VerticalNavItems } from '@layouts/types'

export default [
  {
    heading: 'Dashboard',
  },
  {
    title: 'Dashboard',
    icon: { icon: 'tabler-smart-home' },
    to: '/hr/dashboard',
    rules: [{ action: 'manage', subject: 'default' }],
  },
  {
    heading: 'HR',
  },
  {
    title: 'Employees',
    icon: { icon: 'tabler-users' },
    to: '/hr/employees',
    rules: [{ action: 'read', subject: 'hr' }],
  },
  {
    title: 'Attendance',
    icon: { icon: 'tabler-clock' },
    to: '/hr/attendance',
    rules: [{ action: 'read', subject: 'hr' }],
  },
] as VerticalNavItems

