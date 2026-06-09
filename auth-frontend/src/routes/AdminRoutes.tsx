import { useAuth } from "../context/AuthProvider";
import { Navigate } from "react-router-dom";
function AdminRoutes({ children })
{
    
const { user, loading } = useAuth();
//  console.log(user)
if(loading)
{
    return <div>Loading...</div>
}
if(user?.role != 'admin')
       
    {
        return <Navigate to="/"/>

    }
    return children;

}
export default AdminRoutes;