import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import logo from './images/logo.png'; 


function Reserve2() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const reservationId = searchParams.get('resId'); 
    
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [unavailableSeats, setUnavailableSeats] = useState([]);
    const [selectedLab, setSelectedLab] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [qty, setQty] = useState(1);
    const [studentID, setStudentID] = useState('');
    const [anonymous, setAnonymous] = useState(false);

    // reservation
    useEffect(() => {
        if (reservationId) {
            fetch(`/api/reservations/${reservationId}`)
            .then(res => res.json())
            .then(data => {
                // for checking: console.log('Reservation:', data);
                setSelectedLab(data.labNo);
                setSelectedDate(data.date);
                setSelectedTime(data.timeSlot);
                setQty(data.qty);
                setSelectedSeats(data.selectedSeats || []);
                
                // fetch total booked seats for the lab, date and timeslot
                return fetch(`/api/reservations/booked-seats?lab=${data.labNo}&date=${data.date}&time=${data.timeSlot}`);
            })
            .then(res => res.json())
            .then(bookedData => {
                console.log('Booked: ', bookedData)
                setUnavailableSeats(bookedData.bookedSeats || []);
            })
            .catch(err => {
                console.error(err);
            });
        }
    }, [reservationId]);


    // looping of seats
    const seat_plan = [];
    for(let i = 0; i < 4; i++)
    {
        const seat_row = [];

        for(let j = 0; j < 10; j++)
        {
            const seat_no = i * 10 + j;
            seat_row.push(seat_no);
        }
        seat_plan.push(seat_row);
    }

    function toggleSeat(seatNo){
        if(unavailableSeats.includes(seatNo))
            return;

        const selected = selectedSeats.includes(seatNo);

        if (selected)
        {
            setSelectedSeats(selectedSeats.filter(s => s !== seatNo));
        }
        else
        {
            // goes over qty selected in previous page
            if (selectedSeats.length >= qty)
            {
                alert(`You can only select up to ${qty} seat(s).`);
                return;
            }
            setSelectedSeats(selectedSeats.concat(seatNo));
        }
    }

    function idNumValidation(){
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

        if (!currentUser){
            alert('No user logged in.');
            return false;
        }

        if (!studentID.trim()) {
            alert('Please enter your ID number.');
            return false;
        }

        if (currentUser.role === 'student' && studentID !== currentUser.idNumber){
            alert('Your student ID number does not match.');
            return false;
        }

        return true;
    }

    const confirmReservation = async() => {
        if(!idNumValidation())
            return;

        try{
            const response = await fetch(`/api/reservations/${reservationId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                selectedSeats: selectedSeats,
                studentID: studentID,
                anonymous: anonymous ? 1 : 0
                //status 
                })
            });

            const result = await response.json();

            if(!response.ok)
            {
                alert('Failed reservation');
                return;
            }

            console.log('CHECK: ', result);

            // TODO: Confirmation page
            alert('Reservation confirmed');
            navigate('/homepage');
        }
       catch (err)
       {
            console.error('Error confirming reservation:', err);
            alert('Error confirming reservation.');
       }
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
                {/* error alert
                <div id="reserve-error" className="mt-3 alert alert-danger d-none" role="alert"></div>
                */}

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


    </div> 
    );
}

export default Reserve2;
