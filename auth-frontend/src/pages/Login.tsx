import React, { useState } from 'react'
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';
import { AxiosError } from 'axios';
const Login = () => {
  const {setUser} = useAuth();
    let navigate = useNavigate();
   
  interface LoginData {
  email: string;
  password: string;
}
const [loginData, setLoginData] = useState<LoginData>({
    email:"",
    password:"",
})

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
{
    setLoginData({...loginData, [e.target.name]: e.target.value});

}
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>)=>  
{
    e.preventDefault();
    try
    {
        const res = await api.post('/users/login', loginData);
        console.log(res.data);
        setUser(res.data.user);
        navigate('/profile');

    }
   catch (err:unknown) {
    const error = err  as AxiosError;
  console.log(error);

  if (error.response) {
    console.log(error.response.data);
  } else {
    console.log("Server not responding");
  }
}
}
    


  return (
    <form onSubmit={handleSubmit}>
<input type="text" placeholder='email' name="email" onChange={handleChange}/>
<input type="password" placeholder='password' name="password" onChange={handleChange}/>
<button type='submit'>Login</button>

<button onClick={()=> window.location.href="http://localhost:3000/api/auth/google"}>login with google</button>
    </form>
  )
}

export default Login