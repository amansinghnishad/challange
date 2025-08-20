import { users } from '../data/users'

export function fetchUsers(query: string) {
  return new Promise<{ id: number; name: string; email: string }[]>((resolve) => {
    setTimeout(() => {
      const filteredUsers = users.filter((u) =>
        u.name.toLowerCase().includes(query.toLowerCase()),
      )
      resolve(filteredUsers)
    }, 300)
  })
}
