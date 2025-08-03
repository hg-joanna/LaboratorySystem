import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./styles.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import pfp from './images/pfp.jpg';
import logo from './images/logo.png';

function ReservationLog() {
    const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
    const navigate = useNavigate();

    const [allReservations, setAllReservations] = useState([]);
    const [reservationToDelete, setReservationToDelete] = useState(null);

    const [selectedLab, setSelectedLab] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    const deleteReservation = async (reservationID) => {
        try {
            const responseDeleteReservation = await fetch(`/api/reservations/${reservationID}`, { method: "DELETE" });
            if (!responseDeleteReservation.ok) throw new Error("Failed to delete reservation.");

            setAllReservations((filtered) => 
            filtered.filter(reservation => reservation.reservationID !== reservationID));
        } catch (err) {
            await fetch('/api/errors/logError', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                page: '/reservationLog',
                error: err.message,
                userId: currentUser.idNumber || 'unknown user',
                remarks: 'Deleting reservation error. Check Server and information provided.',
              })
            });
        }
    }

    useEffect(() => {
        const deleteReservationModal = document.getElementById('deleteReservationModal');
        if (deleteReservationModal) {
          import('bootstrap').then(({ Modal }) => {
              Modal.getOrCreateInstance(deleteReservationModal);
          }
        )
        }
    }, [])

    // For the filtering the reservation list based on account role
    useEffect(() => {
        if (currentUser.role === "student") {
            fetch('/api/reservations')
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch reservations");
                return res.json();
            })
            .then((data) => {
                const filtered = data
                .filter(reservation => reservation.studentID === currentUser.idNumber)
                .map(reservation => ({
                    ...reservation,
                    reservationLink: `/reserve-step1?edit=${reservation.reservationID}`
                    
                }));
            setAllReservations(filtered);
            })
            .catch((err) => {
                fetch('/api/errors/logError', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                    page: '/reservationLog',
                    error: err.message,
                    userId: currentUser.idNumber || 'unknown user',
                    remarks: 'Filtering reservations for student had an error. Check Server and information provided.',
                  })
                })
              });
        } else {
            fetch('/api/reservations')
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch reservations");
                return res.json();
            })
            .then((data) => {
                const filtered = data
                .map(reservation => ({
                    ...reservation,
                    reservationLink: `/reserve-step1?edit=${reservation.reservationID}`
                }));
            setAllReservations(filtered);
            })
            .catch((err) => {
                fetch('/api/errors/logError', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                    page: '/reservationLog',
                    error: err.message,
                    userId: currentUser.idNumber || 'unknown user',
                    remarks: 'Filtering reservations had an error. Check Server and information provided.',
                })
              })
            });
        }
    }, [currentUser]);

  return (
    <div className="search-users-container">

      {/* Navbar */}
      <nav className="navbar px-5 py-5">
        <ul className="navbar-nav w-100 d-flex flex-row gap-2">
          {/* Return Button */}
          <li className="nav-item">
            <button className="btn btn-primary btn-sm" onClick={() => navigate(-1)}>
              <i className="bi bi-arrow-left-circle me-1"></i> Return
            </button>
          </li>

          {/* Home Button */}
          <li className="nav-item">
            <Link to="/homepage" className="btn btn-primary btn-sm">
              <i className="bi bi-house-door-fill me-1"></i> Home
            </Link>
          </li>

          {/* Logo */}
          <li className="position-absolute start-50 translate-middle-x">
            <img src={logo} alt="de LAB Salle" className="nav-logo mx-auto d-block" />
          </li>

          {/* Profile Picture */}
          <li className="nav-item ms-auto">
            <Link to="/account">  
                <img src={pfp} id="search-users-account" className="float-end w-50" alt="Profile" />
            </Link>
          </li>
        </ul>
      </nav>

      {/* Filters */}
      <div className="container-fluid d-flex justify-content-center align-items-center">
        <div className="d-flex gap-2 align-items-center">
          {/* Lab Filter */}
          <h5 className="mb-0">Filters:</h5>
          <select className="form-select custom-select-style" id="lab-filter" value={selectedLab} onChange={(e) => setSelectedLab(e.target.value)}>
            <option value="" disabled hidden>&lt;Select Lab no.&gt;</option>
            <option value="G404">G404</option>
            <option value="G302A">G302A</option>
            <option value="G302B">G302B</option>
            <option value="G211">G211</option>
            <option value="G210">G210</option>
          </select>

          {/* Date Filter */}
          <select className="form-select custom-select-style" id="date-filter" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}>
            <option value="" disabled hidden>&lt;Select Date&gt;</option>
            {Array.from({ length: 7 }, (_, i) => {
              const date = new Date();
              date.setDate(date.getDate() + i);
              const formattedDate = date.toISOString().split("T")[0]; // YYYY-MM-DD
              return (
                <option key={formattedDate} value={formattedDate}>
                  {formattedDate}
                </option>
              );
            })}
          </select>

          {/* Time Slot Filter */}
          <select className="form-select custom-select-style" id="time-filter" value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)}>
            <option value="" disabled hidden>&lt;Select Time Slot&gt;</option>
            <option value="08:00 AM - 08:30 AM">08:00 AM - 08:30 AM</option>
            <option value="08:30 AM - 09:00 AM">08:30 AM - 09:00 AM</option>
            <option value="09:00 AM - 09:30 AM">09:00 AM - 09:30 AM</option>
            <option value="09:30 AM - 10:00 AM">09:30 AM - 10:00 AM</option>
            <option value="10:00 AM - 10:30 AM">10:00 AM - 10:30 AM</option>
            <option value="10:30 AM - 11:00 AM">10:30 AM - 11:00 AM</option>
            <option value="11:00 AM - 11:30 AM">11:00 AM - 11:30 AM</option>
            <option value="11:30 AM - 12:00 PM">11:30 AM - 12:00 PM</option>
            <option value="12:00 PM - 12:30 PM">12:00 PM - 12:30 PM</option>
            <option value="12:30 PM - 01:00 PM">12:30 PM - 01:00 PM</option>
            <option value="01:00 PM - 01:30 PM">01:00 PM - 01:30 PM</option>
            <option value="01:30 PM - 02:00 PM">01:30 PM - 02:00 PM</option>
            <option value="02:00 PM - 02:30 PM">02:00 PM - 02:30 PM</option>
            <option value="02:30 PM - 03:00 PM">02:30 PM - 03:00 PM</option>
            <option value="03:00 PM - 03:30 PM">03:00 PM - 03:30 PM</option>
            <option value="03:30 PM - 04:00 PM">03:30 PM - 04:00 PM</option>
            <option value="04:00 PM - 04:30 PM">04:00 PM - 04:30 PM</option>
            <option value="04:30 PM - 05:00 PM">04:30 PM - 05:00 PM</option>
            <option value="05:00 PM - 05:30 PM">05:00 PM - 05:30 PM</option>
            <option value="05:30 PM - 06:00 PM">05:30 PM - 06:00 PM</option>
          </select>

          {/* Clear Button */}
        <button
        id="reservation-search-btn" 
        className="btn reservation-search-btn text-white px-4 py-2"
        onClick={() => {
            setSelectedLab("");
            setSelectedDate("");
            setSelectedTime("");
        }}>
        Clear Filters
        </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-fluid py-4">
        <div className="d-flex align-items-center gap-3">
            { currentUser.role === "student" ? (
                <>
                <h1 className="mb-0">My Reservations</h1>
                <h6 className="mb-0">Student</h6>
                </>
            ) : currentUser.role === "labtech" ? (
                <>
                <h1 className="mb-0">Manage Reservations</h1>
                <h6 className="mb-0">Lab Technician</h6>
                </>
            ) : null
            }
        </div>
        <main className="row r1-main gx-6 d-flex justify-content-center">
          <table className="table table-spacing fixed-table" data-reservation-data-container="true">
            <thead>
              <tr className="table-headers">
                <th className="fixed-col text-center">LAB NO.</th>
                <th className="fixed-col text-center">SEAT</th>
                <th className="fixed-col text-center">RESERVATION DATE</th>
                <th className="fixed-col text-center">TIME SLOT</th>
                <th className="fixed-col text-center">REFERENCE NO.</th>
                <th className="fixed-col text-center">EDIT (<i className="bi bi-pencil-square"></i>)</th>
                <th className="fixed-col text-center">DELETE (<i className="bi bi-trash3"></i>)</th>
              </tr>
            </thead>
            {/* Placeholder for dynamic reservation data */}
            <tbody>
                {allReservations
                    .filter(res =>
                        (selectedLab === "" || res.labNo === selectedLab) &&
                        (selectedDate === "" || res.date === selectedDate) &&
                        (selectedTime === "" || res.timeSlot === selectedTime)
                    )
                    .map((res, index) => (
                        <tr key={index} className="table-data">
                            <td className="text-center lab-number">{res.labNo}</td>
                            <td className="text-center seat-number">{res.selectedSeats.join(", ")}</td>
                            <td className="text-center date">{res.date}</td>
                            <td className="text-center time">{res.timeSlot}</td>
                            <td className="text-center reference-number">{res.reservationID}</td>
                            <td className="text-center reservation-link">
                                <a href={res.reservationLink}>
                                    <i className="bi bi-pencil-square text-primary"></i>
                                </a>
                            </td>
                            <td className="text-center reservation-delete">
                                <button 
                                className="btn p-0 border-0 bg-transparent"
                                data-bs-toggle="modal" 
                                data-bs-target="#deleteReservationModal"
                                onClick={() => setReservationToDelete(res.reservationID)}>
                                    <i className="bi bi-trash3 text-danger"></i>
                                </button>
                            </td>
                        </tr>
                    ))
                }

                {allReservations.length > 0 && 
                    allReservations.filter(res =>
                        (selectedLab === "" || res.labNo === selectedLab) &&
                        (selectedDate === "" || res.date === selectedDate) &&
                        (selectedTime === "" || res.timeSlot === selectedTime)
                    ).length === 0 && (
                        <tr>
                             <td colSpan="6" className="text-center">No reservations found.</td>
                        </tr>
                    )
                }
            </tbody>
          </table>
        </main>
      </div>

        {/* Delete Reservation Modal */}
        <div className="modal fade" id="deleteReservationModal" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-labelledby="deleteReservationModal" aria-hidden="true">
            <div className="modal-dialog modal-dialog-scrollable modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                      <h1 className="modal-title fs-5 text-danger" id="modalLabel">Delete Reservation</h1>
                      <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                  </div>
                  <div className="modal-body">
                      <h6 className="text-danger"><strong>Are you sure you want to delete your reservation?</strong></h6>
                      Once you've deleted your reservation, it will be permanently deleted.
                      <br></br>
                      <br></br>
                      <strong className="text-danger">THIS CANNOT BE UNDONE.</strong>
                  </div>
                  <div className="modal-footer">
                      <button type="button" className="btn btn-danger rounded-5" data-bs-dismiss="modal" id="deleteAcc-button" 
                      onClick={() => {deleteReservation(reservationToDelete); setReservationToDelete(null);}}>Yes</button>
                      <button type="button" className="btn btn-primary" data-bs-dismiss="modal">No</button>
                  </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ReservationLog;
