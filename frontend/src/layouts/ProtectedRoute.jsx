import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
    const isAuthenticated = sessionStorage.getItem("token");
    if(isAuthenticated){
        return <Outlet />
    }
    return <Navigate to = "/login" />
}

export default ProtectedRoute
