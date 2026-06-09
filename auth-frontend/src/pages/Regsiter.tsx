import React, { useState } from 'react'
import api from '../api/axios';

const Regsiter = () => {

    const [form, setForm] = useState({
        name: "",
        email:"",
        password:"",
        role:"user"

    })

    const handleChange = (e) =>
    {
        setForm(({...form, [e.target.name]: e.target.value}));

    }

    const handleSubmit = async(e)=>
    {
        e.preventDefault();
        try
        {
            const res = await api.post('/users/register', form);
            console.log(res.data);

        }
        catch(err)
        {
            console.log(err.response.data);
        }
    }
  return (
    <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder='Name' onChange={handleChange}/>
        <input type="email" name="email" placeholder='Email' onChange={handleChange}/>
        <input type="password" name="password" placeholder='Password' onChange={handleChange}/>
        <select name="role" onChange={handleChange} value={form.role}>
        <option value="user">User</option>
        <option value="admin">Admin</option>

        </select>
        <button type='submit'>Register</button>







    </form>
  )
}

export default Regsiter