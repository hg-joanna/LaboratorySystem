import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useEffect } from 'react';
import logo from './images/logo.png'; 


function Reserve2() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const reservationId = searchParams.get('resId'); 

  useEffect(() => {
    if (reservationId) {
        // Fetch reservation details using reservationId
        fetch(`/api/reservations/${reservationId}`)
        .then(res => res.json())
        .then(data => {
            // populate form with data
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

            {/* TODO: Seats are looped*/}
            <div className="seats-container">
            {seat_plan.map((row, i) => (
                <div key={i + "-row"}>
                    <div className="seat_row">
                        {/* Left seats */}
                        {row.slice(0, 5).map(seat_no => (
                        <button key={seat_no} className="seat">
                            {String(seat_no).padStart(2, '0')}
                        </button>
                        ))}

                        <div/> {/*Space*/}

                        {/* Right seats */}
                        {row.slice(5).map(seat_no => (
                        <button key={seat_no} className="seat">
                            {String(seat_no).padStart(2, '0')}
                        </button>
                        ))}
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
            <section class="reservation-details">
                <div id="reserve-error" class="mt-3 alert alert-danger d-none" role="alert"></div>

                <label class="details-title">Reservation Details</label>

                <div class="details-content">
                    <div class="details-content-row">
                        <div class ="details_selected" >LAB NO.<div class = "white_box" id = "reservation-lab" ></div></div>

                        <div>DATE<div class = "white_box" id = "reservation-date"></div></div>
                    </div>

                    <div class="details-content-row"> 
                        <div class= "details_selected">TIME SLOT<div class = "white_box" id = "reservation-timeslot"></div></div>

                        <div>NO. OF SEAT/S<div class = "white_box" id = "reservation-seatsQty"></div></div>  
                    </div>
                    
                    <div class="details-id">
                        <div>ID NUMBER:</div>
                        <div class = "details-id-form">
                            <input
                                type="number"
                                id="id_number_form"
                                className="form-control"
                                aria-describedby="id-number"
                                placeholder="Enter ID Number (12xxxxxx)"
                                required
                            />
                        </div>
                    </div>

                    <div class = "details-checkbox">
                        <div class="form-check">
                            <input
                                type="checkbox"
                                id="flexCheckChecked"
                                className="form-check-input"
                                unchecked
                            />
                        </div>
                        Reserve anonymously
                    </div>

                    <div class ="reservation-confirm"><button>CONFIRM</button></div>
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
