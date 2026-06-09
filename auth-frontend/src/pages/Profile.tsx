import React, { useEffect, useState } from 'react'
import api from '../api/axios';
import { useAuth } from '../context/AuthProvider';

const Profile =  () => {
   const {user, loading}  = useAuth();
   if(loading)
   {
    return <div>Loading...</div>
   }

    
  return (
    <div>
        <h1>Profile</h1>
        <h2>Name: {user?.name}</h2>
        <h2>Email: { user?.email}</h2>
        <h2>Role: {user?.role}</h2>
    </div>
  )
}

export default Profile