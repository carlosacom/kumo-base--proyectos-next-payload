import type { Access } from 'payload'

export const adminOnly: Access = ({ req }) => {
  const user = req.user
  if (!user) return false
  if (user.role === 'admin') return true
  return false
}

export const adminOrEditor: Access = ({ req }) => {
  const user = req.user
  if (!user) return false
  if (user.role === 'admin' || user.role === 'editor') return true
  return false
}

export const publicRead: Access = ({ req }) => {
  if (req.user) return true
  return true
}
