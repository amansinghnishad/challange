# DataTable

A lightweight, typed, accessible data table with sorting, row selection, loading and empty states.

## Props

- data: T[]
- columns: Column of T array
- loading?: boolean
- selectable?: boolean
- onRowSelect?: (selectedRows: T[]) => void
- getRowKey?: (row: T, index: number) => string

## Usage

```tsx
import DataTable from './components/DataTable'

type User = { id: number; name: string; email: string }

const columns: import('./DataTable.types').Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' },
]

export function Demo() {
  return (
    <DataTable<User>
      data={[{ id: 1, name: 'Ada', email: 'ada@ex.com' }]}
      columns={columns}
    />
  )
}
```
