import { FaEdit, FaTrash } from 'react-icons/fa'
import './UserList.css'

export default function UserList({ users, loading, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="6" className="center">Loading...</td></tr>
          ) : users.length === 0 ? (
            <tr><td colSpan="6" className="center">No records found</td></tr>
          ) : (
            users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>
                  <img 
                    src={user.image} 
                    alt={user.name} 
                    className="avatar"
                    onError={(e) => e.currentTarget.src = 'https://i.pravatar.cc/60'}
                  />
                </td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td className="actions">
                  <button className="icon edit" onClick={() => onEdit(user)} title="Edit">
                    <FaEdit />
                  </button>
                  <button className="icon delete" onClick={() => onDelete(user.id)} title="Delete">
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}