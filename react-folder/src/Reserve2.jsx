import { useNavigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import logo from './images/logo.png'; 


function Reserve2() {
    const navigate = useNavigate();
    
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [unavailableSeats, setUnavailableSeats] = useState([]);
    const [selectedLab, setSelectedLab] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [qty, setQty] = useState(1);
    const [studentID, setStudentID] = useState('');
    const [anonymous, setAnonymous] = useState(false);
    const [currentUser, setCurrentUser] = useState('');
    const [error, setError] = useState('');

    // reservation - get details and then store in session
    useEffect(() => {
        const pending = JSON.parse(sessionStorage.getItem('pendingReservation'));
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

        if (!pending) {
            alert("No reservation details found. Please start again.");
            navigate('/reserve-step1'); 
            return;
        }

        setSelectedLab(pending.labNo);
        setSelectedDate(pending.date);
        setSelectedTime(pending.timeSlot);
        setQty(pending.qty);
        setSelectedSeats(pending.selectedSeats || []); 
        setCurrentUser(currentUser);

        // to save in confirmation modal
        if (currentUser.role === 'student')
            setStudentID(currentUser.idNumber);


        const viewAvailability = async () => {

            try{
                // Fetch booked seats
                const res = await fetch(`/api/reservations/booked-seats?lab=${pending.labNo}&date=${pending.date}&time=${pending.timeSlot}`)
                const bookedData = await res.json(); 
                const seats = bookedData.bookedSeats;
                setUnavailableSeats(seats);
            }
            catch (err) {
                await fetch('/api/errors/logError', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    page: '/reserve-step2',
                    error: err.message,
                    userId: currentUser.email || 'unknown user',
                    remarks: 'Failed to view availability correctly. Check Server and information provided.',
                })
                });
            }

        };

        viewAvailability();

        // refresh periodically
        const refreshTime = setInterval(viewAvailability, 3000); // 3 secs
        return () => clearInterval(refreshTime);

    }, [navigate]);


    useEffect(() => {
        //from the selected seats
        const stillAvailableSeats = [];
        
        for (let i = 0; i < selectedSeats.length; i++) 
        {
            let isAvailable = true;
            
            for (let j = 0; j < unavailableSeats.length; j++) 
            {
                if (selectedSeats[i] === unavailableSeats[j].seatNo) 
                {
                    isAvailable = false; // false if seat is already taken when refreshed
                    setError('Sorry! The seat/s you have selected are already reserved. Please choose another seat/s');
                }
            }
            
            // if the seats selected are still avail
            if (isAvailable) {
                stillAvailableSeats.push(selectedSeats[i]);
            }
        }
        
        if (stillAvailableSeats.length < selectedSeats.length) 
        {
            setSelectedSeats(stillAvailableSeats);
        }
    }, [unavailableSeats, selectedSeats]); 

    // looping of seats for the html
    const seat_plan = [];
    for(let i = 0; i < 4; i++)
    {
        const seat_row = [];

        for(let j = 0; j < 10; j++)
        {
            const seat_no = i * 10 + j + 1;
            seat_row.push(seat_no);
        }
        seat_plan.push(seat_row);
    }

    function toggleSeat(seatNo){
        const selected = selectedSeats.includes(seatNo);

        if(unavailableSeats.includes(seatNo))
        {
            if (selected)
            {
                setSelectedSeats(prev => prev.filter(s => s !== seatNo));
            }

            setError("Sorry! Some of your selected seats were just reserved by another user.");
            return;
        }
            
        if (selected)
        {
            setSelectedSeats(prev => prev.filter(s => s !== seatNo));
            setError('');
        }
        else
        {
            // goes over qty selected in previous page
            if (selectedSeats.length >= qty) {
                setError(`You can only select up to ${qty} seat(s).`);
                return;
            }
            setSelectedSeats(selectedSeats.concat(seatNo));
            setError('');
        }
    }

    async function idNumValidation(){
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

        if (!currentUser)
        {
            alert('No user logged in.');
            return false;
        }

        if ((currentUser.role === 'labtech' || currentUser.role === 'admin') && !studentID)
        {
            setError("Enter the student's ID Number.");
            return false;
        }

        try {
            const res = await fetch (`api/users/id/${studentID}`);
            if (res.status === 404)
            {
                setError("The student has not registered their account in the system.");
                return false;
            }

             const account = await res.json();

             if (account.role !== 'student')
             {
                setError("The ID Number that you entered does not belong to student");
                return false;
             }

             setError('');
             return true;

        } catch (err) {

            await fetch('/api/errors/logError', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                page: '/reserve-step2',
                error: err.message,
                userId: currentUser.email || 'unknown user',
                remarks: 'Failed to validate ID number. Check Server and information provided.',
            })
            });

            return false;
        }
    }

    const confirmReservation = async () => {

        setError('');

        if(selectedSeats.length < qty)
        {
            setError(`Please select ${qty} seats.`);
            return;
        }

        const isValidID = await idNumValidation();
        if (!isValidID) 
            return;



        const pending = JSON.parse(sessionStorage.getItem('pendingReservation'));
        const isEditing = (pending && pending.isEditing === true);

        let method;
        let endpoint;

        if (isEditing) {
            method = 'PUT';
            endpoint = `/api/reservations/${pending.reservationID}`;
        } else {
            method = 'POST';
            endpoint = `/api/reservations`;
        }

        try {

            const response = await fetch(endpoint, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    reservationID: pending.reservationID || `RSV${Date.now()}`,
                    labNo: selectedLab,
                    date: selectedDate,
                    timeSlot: selectedTime,
                    qty: qty,
                    studentID: studentID,
                    selectedSeats: selectedSeats,
                    anonymous: anonymous ? 1 : 0
                })
            });

            if (!response.ok) {
                alert('Failed reservation no');
                return;
            }

            sessionStorage.removeItem('pendingReservation');

            // confirmation modal
            const confirmationModal = document.getElementById('confirmationModal');
            if (confirmationModal){
                    import('bootstrap').then(({ Modal }) => {
                        const modal = new Modal(confirmationModal);
                        modal.show();

                        confirmationModal.addEventListener('hidden.bs.modal', () => {
                            navigate('/homepage');
                        }, {once: true});
                    });
            } else {
                navigate('/homepage');
            }
            
            
        } catch (err) {

            await fetch('/api/errors/logError', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                page: '/reserve-step2',
                error: err.message,
                userId: currentUser.email || 'unknown user',
                remarks: 'Failed to confirm reservation. Check Server and information provided.',
            })
            });

            alert('Error confirming reservation.');
        }
    };

    // student id form box for the lab tech
    let labtechStudentID = null;

    if (currentUser.role === 'labtech' || currentUser.role === 'admin')
    {
        labtechStudentID = (
            <div className="details-id">
                <div>ID NUMBER:</div>
                <div className = "details-id-form">
                    <input
                        type="number"
                        id="id_number_form"
                        className="form-control"
                        aria-describedby="id-number"
                        value = {studentID}
                        onChange={e => setStudentID(e.target.value)}
                        placeholder="Enter ID Number (12xxxxxx)"
                        required
                    />
                </div>
            </div>
        );
    }
    else 
    {
        labtechStudentID = (
            
            <div className="details-id">

            </div>
        );
    }
    
            
    return (
    <div>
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
        </div>


        <div className="container-fluid py-4">
        {/* Reserve a Seat text */}
        <h1 className="mb-4">Reserve a Seat</h1>

        <main className="reserve2-main">
            {/* Seating */}
            <section className="view-seats">
            <div className="seats-front">FRONT</div>

            {/* Seats are looped */}
            <div className="seats-container">
            {seat_plan.map((row, i) => (
                <div key={i + "-row"}>
                    <div className="seat_row">
                        {/* Left seats */}
                        {row.slice(0, 5).map(seat_no => {
                            const seatData = unavailableSeats.find(s => s.seatNo === seat_no);
                            const isUnavailable = Boolean(seatData);
                            const isSelected = selectedSeats.includes(seat_no);
                            return (
                                <button
                                data-testid="seat"
                                key={seat_no}
                                className={`seat ${isUnavailable ? 'booked' : ''} ${isSelected ? 'toggled' : ''}`}
                                disabled={isUnavailable}
                                onClick={() => toggleSeat(seat_no)}
                                title={isUnavailable ? `Reserved by: ${seatData.studentID}` : ''}
                                >
                                {String(seat_no).padStart(2, '0')}
                                </button>
                            );
                        })}

                        <div/> {/*Space*/}

                        {/* Right seats */}
                        {row.slice(5).map(seat_no => {
                            const seatData = unavailableSeats.find(s => s.seatNo === seat_no);
                            const isUnavailable = Boolean(seatData);
                            const isSelected = selectedSeats.includes(seat_no);
                            return (
                                <button
                                data-testid="seat"
                                key={seat_no}
                                className={`seat ${isUnavailable ? 'booked' : ''} ${isSelected ? 'toggled' : ''}`}
                                disabled={isUnavailable}
                                onClick={() => toggleSeat(seat_no)}
                                title={isUnavailable ? `Reserved by: ${seatData.studentID}` : ''}
                                >
                                {String(seat_no).padStart(2, '0')}
                                </button>
                            );
                        })}
                    </div>

                    {/* Tables */}
                    {(i === 0 || i === 2) && (
                        <div className="table_rows">
                        <div className="tables"></div>
                        <div className="tables"></div>
                        </div>
                    )}
                    {i === 1 && <div className="spacer_table"></div>}

                </div>
            ))}
            </div>


            {/* Seats Legend */}
            <div className="lgnd-availability">
                <div className="lgnd-slctd"><i className="bi bi-circle-fill"></i>  Selected</div>
                <div className="lgnd-avail"><i className="bi bi-circle-fill"></i>  Available</div>
                <div className="lgnd-booked"><i className="bi bi-circle-fill"></i>  Booked</div>
            </div>
            </section>

        {/* Reservation Details */}
            <section className="reservation-details">


                <label className="details-title">Reservation Details</label>

                <div className="details-content">
                    <div className="details-content-row">
                        <div className ="details_selected" >LAB NO.<div className = "white_box">{selectedLab}</div></div>

                        <div>DATE<div className = "white_box">{selectedDate}</div></div>
                    </div>

                    <div className="details-content-row"> 
                        <div className= "details_selected">TIME SLOT<div className = "white_box">{selectedTime}</div></div>

                        <div>NO. OF SEAT/S<div className = "white_box">{qty}</div></div>  
                    </div>
                    

                    {labtechStudentID}

                    <div className = "details-checkbox">
                        <div className="form-check">
                            <input
                                type="checkbox"
                                id="flexCheckChecked"
                                className="form-check-input"
                                checked={anonymous}
                                onChange={e => setAnonymous(e.target.checked)}
                            />
                        </div>
                        Reserve anonymously
                    </div>

                    <div className ="reservation-confirm">
                        <button onClick={confirmReservation}>CONFIRM</button></div>
                </div>
                {error && <div className="mt-3 alert alert-danger" id = "reserve2-error">{error}</div>}
            </section> 
        </main>
        </div>

        {/*Help Modal*/}
        <div className="modal fade" id="helpModal" tabIndex="-1" aria-labelledby="helpModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="helpModalLabel">Reservation Help</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              This page allows you to select your seat/s once you have chosen a lab, date and time slot. You may also choose to keep your reservation anonymous. 
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-primary" data-bs-dismiss="modal">OK</button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Details Modal */}
        <div className="modal fade" id="confirmationModal" tabIndex="-1" aria-labelledby="confirmationModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-scrollable">
            <div className="modal-content">
                <div className="modal-header">
                <h1 className="modal-title fs-5" id="confirmationModal">Reservation Details</h1>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div className="modal-body">
                <strong>Student ID: </strong> {studentID} <br />
                <strong>Lab No: </strong> {selectedLab} <br />
                <strong>Date: </strong> {selectedDate} <br />
                <strong>Timeslot: </strong> {selectedTime} <br />
                <strong>Qty: </strong> {qty} <br />
                <strong>Selected Seats: </strong> {selectedSeats.map(seat => seat.toString().padStart(2, '0')).join(', ')} <br /><br />
                <i>Please arrive on time for your scheduled reservation. Late arrivals may result to cancellation of slots.</i>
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

export default Reserve2;
