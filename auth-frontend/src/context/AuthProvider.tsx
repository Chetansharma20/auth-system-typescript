import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios';

 interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
}
interface AuthContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}
const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

interface AuthProviderProps{
  children: React.ReactNode
}
export const AuthProvider = ({children}:AuthProviderProps) => {
  const [loading, setLoading] = useState<boolean>(true);

    const [user,setUser] = useState<User | null>(null);

   useEffect(() => {
    const getProfile = async () => {
        try {
            const res = await api.get("/profile/getprofile");
            setUser(res.data.data.user);
        }
        catch(err) {
            setUser(null);  // ✅ clear user on any error
        }
        finally {
            setLoading(false);
        }
    };
    getProfile();
}, [])

  
  return (
  <AuthContext.Provider value={{user,setUser, loading, setLoading}}>
    {children }
    </AuthContext.Provider>
  )
}
export const useAuth = () =>
{
  const context = useContext(AuthContext)
  

  if(!context)
  {
    throw new Error(  
      "useAuth must be used within AuthProvider"
    )
  }

  return context;
}