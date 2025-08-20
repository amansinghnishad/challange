export interface Column<T> {
	key: string
	title: string
	dataIndex: keyof T
	sortable?: boolean
	render?: (value: unknown, record: T, index: number) => React.ReactNode
	width?: number | string
}

export interface DataTableProps<T> {
	data: T[]
	columns: Column<T>[]
	loading?: boolean
	selectable?: boolean
	onRowSelect?: (selectedRows: T[]) => void
	getRowKey?: (row: T, index: number) => string
	emptyMessage?: string
	className?: string
}

export type SortState<T> = {
	key: string
	dataIndex: keyof T
	direction: 'asc' | 'desc'
} | null
