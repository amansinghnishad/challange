import { useEffect, useState } from 'react'
import './App.css'
import InputField from './components/InputField'
import DataTable from './components/DataTable'
import { ThemeToggle } from './theme/ThemeToggle'
import { useTheme } from './theme/useTheme'
import { fetchUsers } from './api/users'

function App() {
  const [query, setQuery] = useState('')
  const [pwd, setPwd] = useState('')
  const [users, setUsers] = useState<Awaited<ReturnType<typeof fetchUsers>>>([])
  const [loading, setLoading] = useState(false)
  useTheme()

  useEffect(() => {
    setLoading(true)
    fetchUsers(query).then((u) => {
      setUsers(u)
      setLoading(false)
    })
  }, [query])

  const columns: Array<import('./components/DataTable').Column<(typeof users)[number]>> = [
    { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
    { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  ]

  return (
    <div className="min-h-dvh bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors">
      <header className="border-b border-gray-200 dark:border-gray-800">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center gap-4">
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-4">
            <InputField
              label="Search users"
              placeholder="Type a name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              variant="outlined"
              size="md"
              clearable
            />
            <InputField
              label="Password"
              placeholder="Enter password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              variant="filled"
              size="md"
              passwordToggle
              type="password"
              helperText="Use at least 8 characters."
            />
          </div>
          <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-4">
            <h2 className="text-lg font-medium mb-2">Users</h2>
            <DataTable data={users} columns={columns} selectable onRowSelect={() => {}} loading={loading} />
          </div>
        </div>
      </main>
     
    </div>
  )
}

export default App
