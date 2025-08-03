import { useState, useEffect } from 'react'; 
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from "react-router-dom";
import Login from "./Login.jsx";
import Signup from "./Signup.jsx";
import Homepage from "./Homepage.jsx"
import Reserve1 from "./Reserve1.jsx";
import Reserve2 from "./Reserve2.jsx";
import ViewSlots from "./ViewSlots.jsx";
import Account from "./AccountPage.jsx";
import SearchUsers from "./SearchUsers.jsx";
import ReservationLog from "./ReservationLog.jsx";
import AdminHomepage from "./AdminHomepage.jsx";
import AdminAccountPage from "./AdminAccountPage.jsx";
import AdminUserMgr from "./AdminUserMgr.jsx";
import AdminCreateUser from "./AdminCreateUser.jsx";
import AccessDenied from "./AccessDenied.jsx";
import FourOhFoured from "./FourOhFoured.jsx";
import "./styles.css";
const LoadingScreen = () => {
  return(
    <div className="login-page d-flex justify-content-center align-items-center">
      <div className="container-fluid px-5">
        <div className="login-container mx-auto px-4 py-3 shadow-lg rounded-4">
          <div className="text-center">
              <i className="bi bi-hourglass-split mb-3 my-5 fs-1 default_green_icon" alt="Hourglass (Split) - Waiting icon"></i>
              <h4 className="mb-1 my-3 fw-bold">Just a moment...</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

const PublicRoute = ({ element }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem("currentUser"));
    setRole(user?.role);
    setIsLoggedIn(sessionStorage.getItem("isLoggedIn") === "true");
  }, []);

  if (isLoggedIn === null) return LoadingScreen;

  return isLoggedIn
    ? <Navigate to={role === "admin" ? "/admin/homepage" : "/homepage"} replace />
    : element;
};

const ProtectedRoutes = () => {
  const [isAuthorized, setIsAuthorized] = useState(null);

  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem("currentUser"));
    const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    setIsAuthorized(isLoggedIn && user?.role !== "admin");
  }, []);

  if (isAuthorized === null) return LoadingScreen;

  return isAuthorized ? <Outlet /> : <Navigate to="/denied" />;
};

const AdminProtectedRoutes = () => {
  const [isAuthorized, setIsAuthorized] = useState(null);

  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem("currentUser"));
    const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    setIsAuthorized(isLoggedIn && user?.role === "admin");
  }, []);

  if (isAuthorized === null) return LoadingScreen;

  return isAuthorized ? <Outlet /> : <Navigate to="/denied" />;
};

function App() {
  const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
  const role = JSON.parse(sessionStorage.getItem("currentUser"))?.role;
  return (
    <Router>
      <Routes>
        <Route path="/" element={
              isLoggedIn
                ? role === "admin"
                  ? <Navigate to="/admin/homepage" replace />
                  : <Navigate to="/homepage" replace />
                : <Navigate to="/login" replace />
            }
        />
        <Route element={<AdminProtectedRoutes />}>
          <Route path="/admin" element={<AdminHomepage />} />
          <Route path="/admin/homepage" element={<AdminHomepage />} />
          <Route path="/admin/userMgr" element={<AdminUserMgr />} />
          <Route path="/admin/userMgr/create-account" element={<AdminCreateUser />} />
          <Route path="/admin/userMgr/account/:uid?" element={<AdminAccountPage />} />
        </Route>

        <Route element={<ProtectedRoutes />}>
          <Route path="/homepage" element={<Homepage />} />
          <Route path="/reserve-step1" element={<Reserve1 />} />
          <Route path="/reserve-step2" element={<Reserve2 />} />
          <Route path="/viewslots" element={<ViewSlots />} />
          <Route path="/account" element={<Account />} />
          <Route path="/account/:uid?" element={<Account />} />
          <Route path="/account/:email?" element={<Account />} />
          <Route path="/reservationLog" element={<ReservationLog />} />
          <Route path="/searchusers" element={<SearchUsers />} />
        </Route>

        <Route path="/login" element={<PublicRoute element={<Login />} />} />
        <Route path="/signup" element={<PublicRoute element={<Signup />} />} />
        <Route path="*" element={<Navigate to="/missing" replace />} />

        <Route path="/denied" element={<AccessDenied />} />
        <Route path="/missing" element={<FourOhFoured />} />
      </Routes>
    </Router>
  );
}

export default App;
