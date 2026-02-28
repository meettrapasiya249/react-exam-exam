export default function Pagination({ page, totalPages, onPageChange }) {
  const prev = () => onPageChange(Math.max(1, page - 1))
  const next = () => onPageChange(Math.min(totalPages, page + 1))
  return (
    <div className="pagination">
      <button onClick={prev} disabled={page === 1}>Previous</button>
      <span>{page} / {totalPages}</span>
      <button onClick={next} disabled={page === totalPages}>Next</button>
    </div>
  )
}