import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DataTable from './index'

type Row = { id: number; name: string }
const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
] satisfies import('./DataTable.types').Column<Row>[]

const rows: Row[] = [
  { id: 1, name: 'B' },
  { id: 2, name: 'A' },
]

describe('DataTable', () => {
  it('renders rows and supports sorting', async () => {
    const user = userEvent.setup()
    render(<DataTable<Row> data={rows} columns={columns} />)
    expect(screen.getByText('B')).toBeInTheDocument()
    await user.click(screen.getByRole('columnheader', { name: /name/i }))
    // After first click ascending: A should appear before B in DOM order
    const cells = screen.getAllByRole('cell', { name: /a|b/i })
    expect(cells[0]).toHaveTextContent('A')
  })

  it('supports selection', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<DataTable<Row> data={rows} columns={columns} selectable onRowSelect={onSelect} />)
    await user.click(screen.getAllByRole('checkbox')[1])
    expect(onSelect).toHaveBeenCalled()
  })
})
