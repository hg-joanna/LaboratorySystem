import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './styles.css'; 
import logo from './images/logo.png';

function ViewSlots() {
    const [selectedLab, setSelectedLab] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [unavailableSeats, setUnavailableSeats] = useState([]);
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

    useEffect(() => {

        const selected = new Date(selectedDate);
        const today = new Date();
        const diffInDays = (selected - today) / (1000 * 60 * 60 * 24); //1 sec * mins * hr * day

        if (diffInDays < 0 || diffInDays > 7) {
            setError("Please select a date within 7 days from today.");
            return;
        }

        if (!selectedDate) {
            setError("Please choose a date.");
            return;
        } 
        else if (!selectedTime) {
            setError("Please choose a time slot.");
            return;
        }
        else if (!selectedLab) {
            setError("Please select a lab.");
            return;
        } 

        setError(''); // Reset error message


        const viewAvailability = async () => {

            try {
                const res = await fetch(`/api/reservations/booked-seats?lab=${selectedLab}&date=${selectedDate}&time=${selectedTime}`)
                const bookedData = await res.json();
                console.log(bookedData);
                setUnavailableSeats(bookedData.bookedSeats);

                // if (bookedData.bookedSeats.length === 0) {
                //     const availableSeatsModal = document.getElementById('availabilityModal');
                //     if (availableSeatsModal){
                //         import('bootstrap').then(({ Modal }) => {
                //             const modal = new Modal(availableSeatsModal);
                //             modal.show();
                //         });
                //     }
                // }
            
            } catch (err) {
                console.log(err);
                setError("Error fetching seats");
            }

        };

        viewAvailability();

        // refresh periodically
        const refreshTime = setInterval(viewAvailability, 3000); // 3 secs
        return () => clearInterval(refreshTime);

    }, [selectedDate, selectedTime, selectedLab]);


    //For Help Modal
    useEffect(() => {
        const modalTrigger = document.getElementById('helpModal');
        if (modalTrigger) {
        import('bootstrap').then(({ Modal }) => {
            new Modal(modalTrigger);
        });
        }
    }, []);

    //For Popover
   useEffect(() => {
        const popoverTrigger = document.querySelectorAll('[data-bs-toggle="popover"]');

        if (popoverTrigger.length > 0) {
            import('bootstrap').then(({ Popover }) => {
            popoverTrigger.forEach(e => {
                const account = e.getAttribute('data-popover-html');

                const popover = new Popover(e, {
                    html: true,
                    content: account
                });

                e.addEventListener('shown.bs.popover', () => {
                setTimeout(() => {
                    popover.hide();
                }, 2000);
                });
            });
            });
        }
    }, [unavailableSeats]);

    //For seat a
    useEffect(() => {
        const modalTrigger = document.getElementById('helpModal');
        if (modalTrigger) {
        import('bootstrap').then(({ Modal }) => {
            new Modal(modalTrigger);
        });
        }
    }, []);

  return (
    <div>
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

        {/*Main Content*/}
        <div className="container-fluid py-4">
            <h1 className="mb-4">View Available Seats</h1>
            <main className="view-main">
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

                    <div className="slct-lab mb-3">
                        <label htmlFor="lab-select" className="form-label text-white rounded px-2 py-1 small text-center">SELECT A LAB</label>
                        <div className="slct-wrapper">
                        <select id = "lab-select" className="form-select border-0 shadow-none" value={selectedLab} onChange={e => setSelectedLab(e.target.value)}>
                            <option value="">Select Lab</option>
                            {labs.map((t, idx) => <option key={idx} value={t}>{t}</option>)}
                            </select>
                        </div>
                    </div>


                    {error && <div className="mt-3 alert alert-danger">{error}</div>}

                </section>


                <section> 
                    
                    <div className="view-seats">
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
                                        
                                        // popover 
                                        let reservationDetails = 'Available';
                                        if (seatData)
                                        {
                                            if(seatData.anonymous){
                                                reservationDetails = 'Reserved by: ANONYMOUS';
                                            }else{
                                                reservationDetails = `Reserved by: ${seatData.studentID} <br/><a href="/account/${seatData.studentID}">View Profile</a>`;
                                            }
                                        }

                                        return (
                                            <button
                                            key={seat_no}
                                            className= {`seat ${isUnavailable ? 'booked' : ''}`}
                                            data-bs-toggle="popover"
                                            data-bs-placement="right"
                                            title="Reservation Status"
                                            data-popover-html={ reservationDetails }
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

                                        let reservationDetails = 'Available';
                                        if (seatData)
                                        {
                                            if(seatData.anonymous)
                                            {
                                                reservationDetails = 'Reserved by: ANONYMOUS';
                                            }else{
                                                reservationDetails = `Reserved by: ${seatData.studentID} <br/><a href="/account/${seatData.studentID}">View Profile</a>`;
                                            }
                                        }

                                        console.log(`Seat ${seat_no} popover content: ${reservationDetails}`);
                                        return (
                                            <button
                                            key={seat_no}
                                            className= {`seat ${isUnavailable ? 'booked' : ''}`}
                                            data-bs-toggle="popover"
                                            data-bs-placement="right"
                                            title="Reservation Status"
                                            data-popover-html={ reservationDetails }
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
                This page allows you to view the seating availability of a specific lab, given a date an time.
                </div>
                <div className="modal-footer">
                <button type="button" className="btn btn-primary" data-bs-dismiss="modal">OK</button>
                </div>
            </div>
            </div>
        </div>

        {/* All seats available Modal 
        <div className="modal fade" id="availabilityModal" tabIndex="-1" aria-labelledby="availabilityModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-scrollable">
            <div className="modal-content">
                <div className="modal-header">
                <h1 className="modal-title fs-5" id="availabilityModalLabel">View Slots Announcement</h1>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div className="modal-body">
                All seats are currently available for this time slot.
                </div>
                <div className="modal-footer">
                <button type="button" className="btn btn-primary" data-bs-dismiss="modal">OK</button>
                </div>
            </div>
            </div>
        </div>
        */}
    
    </div>
  );
}

export default ViewSlots;
