import type { ReactNode } from 'react'

type GridColumnsProps = {
  children: ReactNode
  cols?: 2 | 3 | 4 | 6
}

const colMap = {
  2: 'grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
  6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
}

export function GridColumns({ children, cols = 3 }: GridColumnsProps) {
  return (
    <div className={`grid gap-4 ${colMap[cols]}`}>{children}</div>
  )
}
