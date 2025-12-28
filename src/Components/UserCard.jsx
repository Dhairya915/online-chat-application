import React from 'react'
import { Link } from 'react-router-dom'

function UserCard(props) {
  const userObject = props.userObject
  return (
    <div key={userObject.id}>
      <Link  className='flex gap-3 border-2' to={`/${userObject.id}`} >
        <img src={userObject.data.profile_pic} className='rounded-full h-10 w-10' />
        <h2>{userObject.data.name}</h2>
      </Link>
    </div>
  )
}

export default UserCard