
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login.jsx";
import Signup from "./Signup.jsx";
import Homepage from "./Homepage.jsx"
import Reserve1 from "./Reserve1.jsx";
import Reserve2 from "./Reserve2.jsx";
import ViewSlots from "./ViewSlots.jsx";
import Account from "./AccountPage.jsx";
import "./styles.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="/reserve-step1" element={<Reserve1 />} />
        <Route path="/reserve-step2" element={<Reserve2 />} />
        <Route path="/viewslots" element={<ViewSlots />} />
        <Route path="/account" element={<Account />} />
        <Route path="/account/:uid?" element={<Account />} />
        <Route path="/account/:email?" element={<Account />} />
        {/*
        <Route path="/searchusers" element={<SearchUsers />} />
        <Route path="/reservationlog" element={<ReservationLog />} />

        
        {/* add more routes/pages here 
        not sure with what i added yet*/}
      </Routes>
    </Router>
  );
}

export default App;
