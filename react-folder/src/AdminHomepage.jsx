import { Link, useNavigate } from "react-router-dom";
import "./styles.css"; // your custom CSS
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap 5
import "bootstrap-icons/font/bootstrap-icons.css"; // Bootstrap icons
import logo from './images/logo.png';
import homepagesmiski from './images/homepage_smiski.png';

function AdminHomepage() {

    const navigate = useNavigate();
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

    //handle logouts (session cookie removal)
    const handleLogout = async () => {
        try {
            await fetch("/api/users/logout", {
                method: "POST",
                credentials: "include",
            });

            sessionStorage.removeItem("isLoggedIn");
            sessionStorage.removeItem("currentUser");
            navigate("/login");
        } catch (error) {
            await fetch('/api/errors/logError', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
            page: '/admin/homepage',
            error: error.message,
            userId: currentUser.email || 'unknown user',
            remarks: 'Failed to log out properly. Check Server and information provided.',
            })
            });
        }
    };


    return(
    <div id = "homepagebg">
        <div className="homepage-container">
            <section className="homepage-header">
                <div className="homepage-header-left">
                    <p id="role-view"> Administrator</p>
                    <button onClick={handleLogout} id="logout-link" className="btn btn-link p-0">Log Out</button>
                </div>

                <div>
                    <img src={logo} id = "homepage-logo" alt = "Homepage"/>
                </div>

                <div className="homepage-header-right">
                    <Link to= "">
                        <button className="btn btn-outline-success rounded-5 w-auto px-4 py-4" data-bs-toggle="modal" data-bs-target="#aboutModal">
                            <i className="bi bi-info-circle display-5"></i>
                        </button>
                    </Link>
                </div>
            </section>

            <main className = "homepage-main">

                <section className="homepage-design">
                    <img src={homepagesmiski} alt = "Homepage Smiski" />
                </section>

                <section className="homepage-buttons">
        
                    <Link to= "/admin/userMgr">
                        <button>
                            <i className="bi bi-laptop"></i>
                            <span>User Manager</span>
                        </button>
                    </Link>

                    <Link to= "/admin/userMgr/create-account">
                        <button>
                            <i className="bi bi-person-plus"></i>
                            <span>Create user account</span>
                        </button>
                    </Link>
                    
                    <Link>
                        <button data-bs-toggle="modal" data-bs-target="#helpModal1"> 
                            <i className="bi bi-archive"></i>
                            <span>Manage Reservations*</span>
                        </button>
                    </Link>

                    <Link>
                        <button data-bs-toggle="modal" data-bs-target="#helpModal2"> 
                            <i className="bi bi-journal-x"></i>
                            <span>View error logs*</span>
                        </button>
                    </Link>
                    
                    <small><i>*Requires MongoDB Shell (CLI-based) or MongoDB Compass (GUI-Based).</i></small>
            
                </section>
            </main>
        </div>
      {/* About modal */}
      <div className="modal fade" id="aboutModal" tabIndex="-1" aria-labelledby="helpModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-scrollable modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="helpModalLabel">About De Lab Salle</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body text-center">
              <img src={logo} id = "org-logo" alt = "Homepage" className="w-50"/>
              <br></br>
              <strong>Version 1.0</strong>
              <br></br>
              <br></br>
              <h5>Developed by:</h5>
              <strong>The members of CCAPDEV-S17 - Group 5 <br></br><i>(Term 3, AY 2024-2025)</i></strong>
              <br></br>
              - Dela Cruz, Tremayne Hope
              <br></br>
              - Go, Meia Richelle Tan
              <br></br>
              - Hong, Joanna Zhang
              <br></br>
              - Salcedo, Marr Raimund Roa
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-primary" data-bs-dismiss="modal">OK</button>
            </div>
          </div>
        </div>
      </div>
       {/* Help Modal - Manage Reservations */}
      <div className="modal fade" id="helpModal1" tabIndex="-1" aria-labelledby="helpModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-scrollable modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="helpModalLabel">Manage Reservation Guidance</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              You may either opt in to:
              <ul>
                <li>Download the MongoDB Shell program right <a href='https://www.mongodb.com/try/download/shell' target="_blank" rel="noopener noreferrer">here</a>. This might require you to have basic knowledge of the Command Line Interface (CLI) since this is a CLI-based tool.</li>
                <li>Download the MongoDB Compass program right <a href='https://www.mongodb.com/try/download/compass' target="_blank" rel="noopener noreferrer">here</a>. This is a GUI-based tool allowing for easy MongoDB database management.</li>
              </ul>
              Once you have either tools (or both) installed, open any of them and then connect to the database <i>(refer to the internal documentation for administrators as to what MongoDB URI you should input on MongoDB Shell or MongoDB Compass to connect to the database)</i>, then go to the <strong>reservations</strong> schema.
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-primary" data-bs-dismiss="modal">OK</button>
            </div>
          </div>
        </div>
      </div>
       {/* Help Modal - View error logs */}
      <div className="modal fade" id="helpModal2" tabIndex="-1" aria-labelledby="helpModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-scrollable modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="helpModalLabel">Viewing of error logs guidance</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              You may either opt in to:
              <ul>
                <li>Download the MongoDB Shell program right <a href='https://www.mongodb.com/try/download/shell' target="_blank" rel="noopener noreferrer">here</a>. This might require you to have basic knowledge of the Command Line Interface (CLI) since this is a CLI-based tool.</li>
                <li>Download the MongoDB Compass program right <a href='https://www.mongodb.com/try/download/compass' target="_blank" rel="noopener noreferrer">here</a>. This is a GUI-based tool allowing for easy MongoDB database management.</li>
              </ul>
              Once you have either tools (or both) installed, open any of them and then connect to the database <i>(refer to the internal documentation for administrators as to what MongoDB URI you should input on MongoDB Shell or MongoDB Compass to connect to the database)</i>, then go to the <strong>errors</strong> schema.
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-primary" data-bs-dismiss="modal">OK</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    )
}

export default AdminHomepage;
