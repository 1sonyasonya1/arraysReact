import { useState } from "react";

const initialUsers = [
  { id: 1, name: 'Иван' },
  { id: 2, name: 'Мария' },
  { id: 3, name: 'Алексей' },
];

export default function UserList() {
  const [users, setUsers] = useState(initialUsers);
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');


  function handleRename(e) {
    if (e.key === 'Enter') {
      setUsers(users.map(user => (
        user.id === editingId ? { ...user, name: editingName } : user
      )))
      setEditingId(null);
    } else if (e.key === "Escape") {
      setEditingId(null)
    }
  }

  return (
    <>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.id === editingId ? (
              <>
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onKeyDown={handleRename}
                  autoFocus />
              </>
            ) : (
              <>
                <span>{user.name}</span>
                <button onClick={() => { setEditingId(user.id); setEditingName(user.name) }}>Rename</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  )

}