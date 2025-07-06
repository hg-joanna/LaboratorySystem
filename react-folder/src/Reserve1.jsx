import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  const [selectedLab, setSelectedLab] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [group, setGroup] = useState(false);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');
  const navigate = useNavigate(); 

  const times = [
    "08:00 AM - 08:30 AM", "08:30 AM - 09:00 AM", "09:00 AM - 09:30 AM", "09:30 AM - 10:00 AM",
    "10:00 AM - 10:30 AM", "10:30 AM - 11:00 AM", "11:00 AM - 11:30 AM", "11:30 AM - 12:00 PM",
    "12:00 PM - 12:30 PM", "12:30 PM - 01:00 PM", "01:00 PM - 01:30 PM", "01:30 PM - 02:00 PM",
    "02:00 PM - 02:30 PM", "02:30 PM - 03:00 PM", "03:00 PM - 03:30 PM", "03:30 PM - 04:00 PM",
    "04:00 PM - 04:30 PM", "04:30 PM - 05:00 PM", "05:00 PM - 05:30 PM", "05:30 PM - 06:00 PM"
  ];

  const labs = ["G404", "G302A", "G302B", "G211", "G210"];

  const labImages = {
    G404: g404,
    G302A: g302a,
    G302B: g302b,
    G211: g211,
    G210: g210,
  };


  const handleViewSeats = async () => {
    setError('');
    if (!selectedLab) return setError('Please select a lab.');
    if (!selectedDate) return setError('Please choose a date.');
    if (!selectedTime) return setError('Please choose a time slot.');

    try {
      const resp = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lab: selectedLab,
          date: selectedDate,
          timeSlot: selectedTime,
          qty,
          studentID: JSON.parse(sessionStorage.getItem('currentUser'))?.email || '',
          selectedSeats: []
        })
      });

      if (!resp.ok) {
        const { error: msg } = await resp.json();
        return setError(msg || 'Failed to proceed.');
      }

      const { reservationID } = await resp.json();
      navigate(`/reserve/2?resId=${reservationID}`);
    } catch (err) {
      setError("Network error or server not responding.");
    }
  };

  return (
    <div className="reserve1-container">
      <nav className="navbar px-5 py-5">
        <ul className="navbar-nav w-100 d-flex flex-row gap-2">
          <li>
            <button className="btn btn-primary btn-sm" onClick={() => navigate(-1)}>
              <i className="bi bi-arrow-left-circle me-1" /> Return
            </button>
          </li>
          <li>
            <a href="/" className="btn btn-primary btn-sm">
              <i className="bi bi-house-door-fill me-1" /> Home
            </a>
          </li>
          <li className="position-absolute start-50 translate-middle-x">
            <img src={logo} alt="de LAB Salle" className="nav-logo" />
          </li>
          <li className="ms-auto">
            <button className="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#helpModal">
              <i className="bi bi-question-circle-fill me-1" /> Help
            </button>
          </li>
        </ul>
      </nav>

      <div className="container-fluid py-4">
        <h1 className="mb-4">Reserve a Seat</h1>
        <div className="row gx-6 justify-content-center">
          <div className="col-lg-4 p-4">
            <label className="form-label">SELECT DATE</label>
            <input type="date" className="form-control mb-3" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />

            <label className="form-label">SELECT TIME SLOT</label>
            <select className="form-select mb-3" value={selectedTime} onChange={e => setSelectedTime(e.target.value)}>
              <option value="">-- Select Time Slot --</option>
              {times.map(t => <option key={t} value={t}>{t}</option>)}
            </select>

            <div className="form-check mb-3">
              <input className="form-check-input" type="checkbox" id="group-toggle" checked={group} onChange={() => { setGroup(!group); if (group) setQty(1); }} />
              <label className="form-check-label" htmlFor="group-toggle">GROUP RESERVATION</label>
            </div>

            <div className="mb-3">
              <label className="form-label">QTY.</label>
              <input type="number" className="form-control" min="1" max="5" disabled={!group} value={qty} onChange={e => setQty(e.target.value)} />
            </div>
            <small className="text-muted fst-italic">
              <i className="bi bi-exclamation-triangle me-1" /> You can only reserve up to 5 seats.
            </small>
          </div>

          <div className="col-lg-8 p-4">
            <h2 className="text-center mb-3">SELECT A LAB</h2>
            <div className="d-flex flex-wrap justify-content-center">
              {labs.map(lab => (
                <div
                  key={lab}
                  className={`lab-card text-center m-2 p-3 ${selectedLab === lab ? 'selected' : ''}`}
                  onClick={() => setSelectedLab(lab)}
                >
                  <img src={labImages[lab]} alt={lab} className="lab-img mb-2 w-100" />
                  <div className="lab-name fw-bold">{lab}</div>
                </div>
              ))}
            </div>
            {error && <div className="alert alert-danger mt-3">{error}</div>}
            <div className="d-flex justify-content-end mt-4">
              <button className="btn btn-primary px-4" onClick={handleViewSeats}>View Seats</button>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="helpModal" tabIndex="-1">
        <div className="modal-dialog"><div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Reservation Help</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div className="modal-body">Choose a lab, date, and time slot. Optionally reserve multiple seats.</div>
          <div className="modal-footer"><button className="btn btn-primary" data-bs-dismiss="modal">OK</button></div>
        </div></div>
      </div>
    </div>
  );
}

export default Reserve1;
