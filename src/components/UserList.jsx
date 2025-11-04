import React from 'react'
import { Link } from 'react-router-dom';

const usersData = [
  { id: 1, name: 'Alice', email: 'alice@example.com', role: 'Developer' },
  { id: 2, name: 'Bob', email: 'bob@example.com', role: 'Designer' },
  { id: 3, name: 'Charlie', email: 'charlie@example.com', role: 'Project Manager' },
];

function UserList() {


  return (
    <div>
      <h2>users List</h2>
      <ul>
            {usersData.map(user => (
                <li key={user.id}>
                    <Link to={`/users/${user.id}`}>{user.name}</Link>
                </li>
            ))}
        </ul>
    </div>
  )
}


export { usersData }
export default UserList