interface Props {
  value: string
  onChange: (value: string) => void
}

export function parseNumbers(input: string): number[] {
  return input
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map((s) => parseInt(s, 10))
    .filter((n) => !isNaN(n))
}

export default function MainInput({ value, onChange }: Props) {
  return (
    <div className="main-input-wrap">
      <label className="input-label" htmlFor="numeral-input">
        Enter numbers (spaces or commas)
      </label>
      <input
        id="numeral-input"
        className="main-input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. 1, 4, 9, 42, 1999"
        autoFocus
      />
    </div>
  )
}
