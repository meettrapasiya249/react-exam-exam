import { useEffect, useState, useMemo } from 'react'
import './App.css'
import UserForm from './components/UserForm'
import UserList from './components/UserList'
import SearchBar from './components/SearchBar'
import ShowEntries from './components/ShowEntries'
import Pagination from './components/Pagination'
import { fetchUsers, createUser, updateUser, deleteUser } from './services/api'

function App() {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(5)
  const [search, setSearch] = useState('')
  const [users, setUsers] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(null)

  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / limit)), [total, limit])

  const load = async () => {
    setLoading(true)
    try {
      const res = await fetchUsers({ page, limit, search })
      setUsers(res.data)
      setTotal(res.total)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [page, limit, search])

  const handleSubmit = async (values, reset) => {
    if (editing) {
      await updateUser(editing.id, values)
      setEditing(null)
    } else {
      await createUser(values)
    }
    reset()
    setPage(1)
    load()
  }

  return (
    <div className="container">
      <h1>React CRUD Application</h1>
      
      <UserForm 
        key={editing ? editing.id : 'new'}
        initialData={editing} 
        onSubmit={handleSubmit} 
        onCancel={() => setEditing(null)} 
      />
      
      <div className="toolbar">
        <ShowEntries limit={limit} onLimitChange={setLimit} />
        <SearchBar search={search} onSearchChange={setSearch} />
      </div>
      
      <UserList 
        users={users} 
        loading={loading} 
        onEdit={setEditing} 
        onDelete={async (id) => {
          await deleteUser(id)
          load()
        }} 
      />
      
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      
      <div className="footer">
        Showing {users.length ? (limit * (page - 1) + 1) : 0} to{' '}
        {limit * (page - 1) + users.length} of {total} entries
      </div>
    </div>
  )
}

export default App