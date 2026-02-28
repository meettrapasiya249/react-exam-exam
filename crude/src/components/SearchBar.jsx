export default function SearchBar({ search, onSearchChange }) {
  return (
    <div className="search-bar">
      <label>Search:</label>
      <input
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search users..."
      />
    </div>
  )
}
