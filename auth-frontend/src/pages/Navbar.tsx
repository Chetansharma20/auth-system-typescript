import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/axios';
import { useAuth } from '../context/AuthProvider';

const Navbar = () => {

  const {user} = useAuth();
let navigate = useNavigate();
    const logout = async ()=>
    {
      await api.post('/users/logout',{},{
        // headers:{
        //   Authorization: `Bearer ${localStorage.getItem('token')}`
        // }
      })
        localStorage.removeItem('token');
        navigate('/login');
    }
  return (
  <nav
  style={{
    display:'flex',
    gap:'20px',
    padding:'20px',
    background:"#eee"
  }}
  >
<Link to="/">Home</Link>

<Link to="/login">Login</Link>

<Link to="/profile">Profile</Link>


  {user?.role === 'admin' && <Link to="/get-users">Get Users</Link>}

<Link to="/register">Register</Link>

<button onClick={logout}>Logout</button>

  </nav>

  )
}

export default Navbar