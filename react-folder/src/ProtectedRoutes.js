import { Outlet, Navigate } from "react-router-dom";

const ProtectedRoutes = () => {
    let auth = { token: sessionStorage.getItem("isLoggedIn") === "true" }
    return(
        auth.token ? <Outlet/> : <Navigate to="/login"/>
    )
};

export default ProtectedRoutes