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
import "./styles.css";

const PublicRoute = ({ element }) => {
  const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? <Navigate to="/homepage" /> : element;
};

const ProtectedRoutes = () => {
  const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? <Outlet/> : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<ProtectedRoutes/>}>
          <Route path="/" element={<Homepage />} />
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
      </Routes>
    </Router>
  );
}

export default App;
