type TagProps = {
  label: string
}

export function Tag({ label }: TagProps) {
  return (
    <span className="bracket-label border border-zinc-300 px-2.5 py-1">
      {label}
    </span>
  )
}
