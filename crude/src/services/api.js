import axios from 'axios'

let MOCK_USERS = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "1234567890",
    image: "https://i.pravatar.cc/150?u=1",
    status: true
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "9876543210",
    image: "https://i.pravatar.cc/150?u=2",
    status: true
  }
]

export const fetchUsers = async ({ page, limit, search }) => {
  let filtered = MOCK_USERS.filter(u => u.status)
  
  if (search) {
    filtered = filtered.filter(u => 
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.phone.includes(search)
    )
  }
  
  const total = filtered.length
  const start = (page - 1) * limit
  const end = start + limit
  const data = filtered.slice(start, end)
  
  return { data, total }
}

export const createUser = async (payload) => {
  const newUser = {
    id: MOCK_USERS.length + 1,
    ...payload,
    status: true
  }
  MOCK_USERS.push(newUser)
  return newUser
}

export const updateUser = async (id, payload) => {
  const index = MOCK_USERS.findIndex(u => u.id === id)
  if (index !== -1) {
    MOCK_USERS[index] = { ...MOCK_USERS[index], ...payload }
    return MOCK_USERS[index]
  }
  return null
}

export const deleteUser = async (id) => {
  const index = MOCK_USERS.findIndex(u => u.id === id)
  if (index !== -1) {
    MOCK_USERS.splice(index, 1)
    return { success: true }
  }
  return { success: false }
}

export default { fetchUsers, createUser, updateUser, deleteUser }