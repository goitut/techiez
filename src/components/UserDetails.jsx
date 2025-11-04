import React from 'react'
import { useParams } from 'react-router-dom'
import { usersData } from './UserList'

function UserDetails() {
  const {userId} = useParams();

  const user = usersData.find(u => u.id === parseInt(userId));

  return (
    <div>
      <h2>{user.name}'s Profile</h2>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Role:</b> {user.roleole}</p>
    </div>
  )
}

export default UserDetails