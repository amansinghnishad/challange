import React, { useMemo, useState } from 'react'
import cls from './DataTable.module.css'
import type { Column, DataTableProps, SortState } from './DataTable.types'
import { cx } from '../../utils/cx'

function compareValues(a: unknown, b: unknown): number {
	if (a === b) return 0
	if (a == null) return 1
	if (b == null) return -1
	if (typeof a === 'number' && typeof b === 'number') return a - b
	if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime()
	const as = String(a).toLowerCase()
	const bs = String(b).toLowerCase()
	if (as === bs) return 0
	return as > bs ? 1 : -1
}

function sortData<T>(data: T[], sort: SortState<T>): T[] {
	if (!sort) return data
	const { dataIndex, direction } = sort
	return [...data].sort((a, b) => {
		const av = a[dataIndex] as unknown
		const bv = b[dataIndex] as unknown
		const cmp = compareValues(av, bv)
		return direction === 'asc' ? cmp : -cmp
	})
}

export function DataTable<T>({
	data,
	columns,
	loading = false,
	selectable = false,
	onRowSelect,
	getRowKey,
	emptyMessage = 'No data',
	className,
}: DataTableProps<T>) {
	const [sort, setSort] = useState<SortState<T>>(null)
	const [selected, setSelected] = useState<Set<number>>(new Set())

	const sorted = useMemo(() => sortData(data, sort), [data, sort])

	const toggleSort = (col: Column<T>) => {
		if (!col.sortable) return
		setSort((prev) => {
			if (!prev || prev.key !== col.key) return { key: col.key, dataIndex: col.dataIndex, direction: 'asc' }
			if (prev.direction === 'asc') return { ...prev, direction: 'desc' }
			return null
		})
	}

	const toggleRow = (idx: number) => {
		setSelected((prev) => {
			const next = new Set(prev)
			if (next.has(idx)) next.delete(idx)
			else next.add(idx)
			return next
		})
	}

	const allChecked = selectable && sorted.length > 0 && selected.size === sorted.length
	const someChecked = selectable && selected.size > 0 && selected.size < sorted.length

	const onHeaderCheck = () => {
		if (!selectable) return
		setSelected((prev) => {
			if (prev.size === sorted.length) return new Set()
			return new Set(sorted.map((_, i) => i))
		})
	}

	React.useEffect(() => {
		if (!onRowSelect) return
		const rows = [...selected].map((i) => sorted[i])
		onRowSelect(rows)
	}, [selected, sorted, onRowSelect])

	return (
		<div className={cx(cls.container, className)}>
			<div className={cls.tableWrapper} role="table" aria-busy={loading || undefined}>
				<div className={cls.header} role="rowgroup">
					<div className={cls.row} role="row">
						{selectable && (
							<div className={cls.cell} role="columnheader" aria-label="Select all">
								<input
									type="checkbox"
									aria-checked={someChecked ? 'mixed' : allChecked}
									checked={allChecked}
									ref={(el) => {
										if (el) el.indeterminate = someChecked
									}}
									onChange={onHeaderCheck}
								/>
							</div>
						)}
						{columns.map((c) => {
							const isActive = sort?.key === c.key
							const dir = isActive ? sort?.direction : undefined
							return (
								<button
									key={c.key}
									role="columnheader"
									className={cx(cls.cell, cls.headerCell)}
									onClick={() => toggleSort(c)}
									aria-sort={isActive ? (dir === 'asc' ? 'ascending' : 'descending') : 'none'}
									disabled={!c.sortable}
									style={{ width: c.width }}
								>
									<span>{c.title}</span>
									{c.sortable && (
										<span className={cls.sortIcon} data-active={isActive} aria-hidden>
											<span className={cx(cls.sortUp, dir === 'asc' && cls.sortActive)}>▲</span>
											<span className={cx(cls.sortDown, dir === 'desc' && cls.sortActive)}>▼</span>
										</span>
									)}
								</button>
							)
						})}
					</div>
				</div>

				<div className={cls.body} role="rowgroup">
					{loading ? (
						<div className={cls.empty} role="row">
							<div className={cls.cell} role="cell">Loading…</div>
						</div>
					) : sorted.length === 0 ? (
						<div className={cls.empty} role="row">
							<div className={cls.cell} role="cell">{emptyMessage}</div>
						</div>
					) : (
						<>
							{sorted.map((row, rIdx) => {
								const key = getRowKey ? getRowKey(row, rIdx) : String(rIdx)
								const isSelected = selected.has(rIdx)
								return (
									<div
										key={key}
										className={cx(cls.row, isSelected && cls.rowSelected)}
										role="row"
										aria-selected={selectable ? isSelected : undefined}
									>
										{selectable && (
											<div className={cls.cell} role="cell" aria-label={`Select row ${rIdx + 1}`}>
												<input
													type="checkbox"
													checked={isSelected}
													onChange={() => toggleRow(rIdx)}
												/>
											</div>
										)}
										{columns.map((c, cIdx) => {
											const value = row[c.dataIndex] as unknown
											return (
												<div key={c.key + '-' + cIdx} className={cls.cell} role="cell" style={{ width: c.width }}>
													{c.render ? c.render(value as never, row, rIdx) : String(value ?? '')}
												</div>
											)
										})}
									</div>
								)
							})}
						</>
					)}
				</div>
			</div>
		</div>
	)
}

export default DataTable
