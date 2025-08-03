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
import "./styles.css";
import FourOhFoured from "./FourOhFoured.jsx";

const PublicRoute = ({ element }) => {
  const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? <Navigate to="/homepage" /> : element;
};

const ProtectedRoutes = () => {
  const role = JSON.parse(sessionStorage.getItem("currentUser"))?.role;
  const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
  const isNonAdmin = role !== "admin";
  return isLoggedIn && isNonAdmin ? <Outlet /> : <Navigate to="/denied" />;
};

const AdminProtectedRoutes = () => {
  const role = JSON.parse(sessionStorage.getItem("currentUser"))?.role;
  const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true" && role === "admin";
  return isLoggedIn ? <Outlet/> : <Navigate to="/denied" />;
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
          <Route path="/reserve-step2" elem ent={<Reserve2 />} />
          <Route path="/viewslots" element={<ViewSlots />} />
          <Route path="/account" element={<Account />} />
          <Route path="/account/:uid?" element={<Account />} />
          <Route path="/account/:email?" element={<Account />} />
          <Route path="/reservationLog" element={<ReservationLog />} />
          <Route path="/searchusers" element={<SearchUsers />} />
          {/* <Route path="/admin/*" element={<Navigate to="/denied" replace />} /> */}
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
