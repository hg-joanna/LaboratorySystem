import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

//Styling and image imports
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles.css'; 
import logo from './images/logo.png';
import g404 from './images/G404.png';
import g302a from './images/G302A.png';
import g302b from './images/G302B.png';
import g211 from './images/G211.png';
import g210 from './images/G210.png';


function Reserve1() {
  // State for reservation details
  const [selectedLab, setSelectedLab] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [group, setGroup] = useState(false);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // For editing existing reservations
  const [searchParams] = useSearchParams();
  const editingResId = searchParams.get('edit');

  const times = [
    "08:00 AM - 08:30 AM", "08:30 AM - 09:00 AM", "09:00 AM - 09:30 AM", "09:30 AM - 10:00 AM",
    "10:00 AM - 10:30 AM", "10:30 AM - 11:00 AM", "11:00 AM - 11:30 AM", "11:30 AM - 12:00 PM",
    "12:00 PM - 12:30 PM", "12:30 PM - 01:00 PM", "01:00 PM - 01:30 PM", "01:30 PM - 02:00 PM",
    "02:00 PM - 02:30 PM", "02:30 PM - 03:00 PM", "03:00 PM - 03:30 PM", "03:30 PM - 04:00 PM",
    "04:00 PM - 04:30 PM", "04:30 PM - 05:00 PM", "05:00 PM - 05:30 PM", "05:30 PM - 06:00 PM"
  ];

  const labs = ["G404", "G302A", "G302B", "G211", "G210"];

  const labImages = { // Mapping lab names to their respective images
    G404: g404,
    G302A: g302a,
    G302B: g302b,
    G211: g211,
    G210: g210,
  };

  // // Function to handle lab selection, passing to server, and going to reserve-step2
  const handleViewSeats = async () => {
    setError(''); // Reset error message
    if (!selectedLab) {
      return setError("Please select a lab.");
    } else if (!selectedDate) {
      return setError("Please choose a date.");
    } else if (!selectedTime) {
      return setError("Please choose a time slot.");
    }

    const selected = new Date(selectedDate);
    const today = new Date();
    const diffInDays = (selected - today) / (1000 * 60 * 60 * 24); //1 sec * mins * hr * day

    if (diffInDays < 0 || diffInDays > 7) {
      return setError("Please select a date within 7 days from today.");
    }


    const qtyInt = parseInt(qty); // Validate quantity input of seats before continuing
    if (isNaN(qtyInt) || qtyInt < 1 || qtyInt > 5) {
      return setError('Quantity must be between 1 and 5.');
    }

    //Save data to sessionStorage instead of directly to server
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser')) || {};
    const pendingData = {
      reservationID: editingResId || `RSV${Date.now()}`,
      labNo: selectedLab,
      date: selectedDate,
      timeSlot: selectedTime,
      qty: qtyInt,
      studentID: currentUser.idNumber || '',
      selectedSeats: [],
      isEditing: !!editingResId
    };

    sessionStorage.setItem("pendingReservation", JSON.stringify(pendingData));

    if (editingResId) { // pass the current session reservation ID fr next step
      navigate(`/reserve-step2?resId=${editingResId}`);
    } else {
      navigate(`/reserve-step2`);
    }

  };

  //For Help Modal
  useEffect(() => {
  if (editingResId) {
    fetch(`/api/reservations/${editingResId}`)
      .then(res => res.json())
      .then(data => {
        setSelectedLab(data.labNo);
        setSelectedDate(data.date);
        setSelectedTime(data.timeSlot);
        setQty(data.qty);
        setGroup(data.qty > 1);

        const currentUser = JSON.parse(sessionStorage.getItem('currentUser')) || {};
        const pendingData = {
          reservationID: data.reservationID,
          labNo: data.labNo,
          date: data.date,
          timeSlot: data.timeSlot,
          qty: data.qty,
          studentID: currentUser.idNumber || '',
          selectedSeats: data.selectedSeats || [],
          isEditing: !!editingResId
        };

        sessionStorage.setItem('pendingReservation', JSON.stringify(pendingData));
      })
      .catch(err => {
        console.error('Error loading reservation for editing:', err);
        setError('Failed to load reservation. Try again.');
      });
  }
}, [editingResId]);


  return (
    <div className="reserve1-container">
      {/* Navbar */}
      <nav className="navbar px-5 py-5">
        <ul className="navbar-nav w-100 d-flex flex-row gap-2">
          <li>
            <button className="btn btn-primary btn-sm" onClick={() => navigate(-1)}>
              <i className="bi bi-arrow-left-circle me-1" /> Return
            </button>
          </li>
          <li>
            <Link to="/homepage" className="btn btn-primary btn-sm">
              <i className="bi bi-house-door-fill me-1" /> Home
            </Link>
          </li>
          <li className="position-absolute start-50 translate-middle-x">
            <img src={logo} alt="de LAB Salle" className="nav-logo" />
          </li>
          <li className="ms-auto">
            <button className="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#helpModal">
              <i className="bi bi-question-circle-fill me-1" /> What's this?
            </button>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <div className="container-fluid py-4">
        <h1 className="mb-4">Reserve a Seat</h1>
        <main className="row r1-main gx-6 d-flex justify-content-center">

          {/* Left Section */}
          <section className="col-lg-4 r1-slct p-4">
            <div className="slct-date mb-3">
              <label htmlFor="date-input" className="form-label text-white rounded px-2 py-1 small text-center">SELECT DATE</label>
              <div className="slct-wrapper mb-3">
                <input type="date" id="date-input" className="form-control border-0 shadow-none" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
              </div>
            </div>

            <div className="slct-time mb-3 position-relative">
              <label htmlFor="time-select" className="form-label text-white rounded px-2 py-1 small text-center">SELECT TIME SLOT</label>
              <div className="slct-wrapper">
                <select id="time-select" className="form-select border-0 shadow-none" value={selectedTime} onChange={e => setSelectedTime(e.target.value)}>
                  <option value="">Select Time Slot</option>
                  {times.map((t, idx) => <option key={idx} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div className="form-check r1-group-rsv mb-3">
              <input className="custom-checkbox form-check-input me-2" type="checkbox" id="group-toggle" checked={group} onChange={() => { setGroup(!group); if (group) setQty(1); }} />
              <label className="form-check-label text-white rounded px-2 py-1 small text-center" htmlFor="group-toggle">GROUP RESERVATION</label>
            </div>

            <div className="d-flex align-items-start qty-input mb-3">
              <label htmlFor="qty" className="form-label me-2 w-25 text-center text-white rounded px-2 py-1 small">QTY.</label>
              <input type="number" id="qty" className="form-control form-control-sm w-50" min="1" max="5" disabled={!group} value={qty} onChange={e => setQty(e.target.value)} />
            </div>

            <div className="d-flex align-items-center text-muted fst-italic small">
              <i className="bi bi-exclamation-triangle me-2"></i>
              <p className="mb-0">You can only reserve up to 5 seats.</p>
            </div>
          </section>

          {/* Right Section */}
          <section className="col-lg-8 r1-lab-slct">
            <h2 className="mb-3 text-white text-center fw-normal rounded px-2 py-1 small r1-heading">SELECT A LAB</h2>
            <div className="r1-lab-wrap p-4">
              <div className="r1-lab-options">
                {labs.map(lab => (
                  <div key={lab} className={`lab-card text-center p-3 ${selectedLab === lab ? 'selected' : ''}`} onClick={() => setSelectedLab(lab)}>
                    <img src={labImages[lab]} alt={lab} className="img-fluid rounded mx-auto d-block mb-3 lab-img" />
                    <div className="lab-name fw-bold">{lab}</div>
                  </div>
                ))}
              </div>
            </div>

            {error && <div className="mt-3 alert alert-danger">{error}</div>}

            <div className="d-flex justify-content-end mt-4">
              <div className="d-flex align-items-center gap-4">
                <p className="mb-0 fw-bold text-muted">PROCEED TO NEXT STEP</p>
                <button className="btn view-seats-btn text-white px-4 py-2" onClick={handleViewSeats}> View Seats </button>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Help Modal */}
      <div className="modal fade" id="helpModal" tabIndex="-1" aria-labelledby="helpModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="helpModalLabel">Reservation Help</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              This page allows you to choose a specific date, time slots, and lab to reserve. Additionally, it allows you to specify if you are reserving for a group.
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-primary" data-bs-dismiss="modal">OK</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reserve1;
