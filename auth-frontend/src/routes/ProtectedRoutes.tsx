import React from 'react'
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';

const ProtectedRoutes = ({children}) => {
    const {user, loading} = useAuth();

    if (loading) return <div>Loading...</div>  // ✅ not null

    if (!user) return <Navigate to="/login" />;

    return children;
}

export default ProtectedRoutes