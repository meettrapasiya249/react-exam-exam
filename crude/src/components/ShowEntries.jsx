export default function ShowEntries({ limit, onLimitChange }) {
  return (
    <div className="show-entries">
      <label>Show </label>
      <select value={limit} onChange={(e) => onLimitChange(Number(e.target.value))}>
        <option value={5}>5</option>
        <option value={10}>10</option>
        <option value={15}>15</option>
        <option value={20}>20</option>
      </select>
      <span> entries</span>
    </div>
  )
}