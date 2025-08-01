
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import PrivateRoutes from "./PrivateRoutes.js";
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

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<PrivateRoutes/>}>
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

        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
