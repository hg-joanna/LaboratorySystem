import { useState, useEffect } from 'react'; 
import { Link, useNavigate } from "react-router-dom";

// Webpage styling, image, and other asset imports
import "bootstrap/dist/css/bootstrap.min.css"; 
import "bootstrap-icons/font/bootstrap-icons.css"; 
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import orglogo from './images/logo.png'; 
import './styles.css';

function AdminCreateUser() {    
    // Account creation states
    const [role, setRole] = useState("labtech");
    const [name, setName] = useState("");
    const [bio, setBio] = useState("");
    const [email, setEmail] = useState("");
    const [idNumber, setIdNumber] = useState("");
    const [birthday, setBirthday] = useState("");
    const [pronouns, setPronouns] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // State for success, warning, and error status
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    // Other variables
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            setError(null);
            setSuccess(null);
        };   
        fetchData();
    }, []);

    // For editing user data and Saving changes to the (MongoDB) database
    const handleSaveChanges = async (e) => {
        e.preventDefault();
        if(error) {
            setError(false);
        }

        if(success) {
            setSuccess(false);
        }

        if(password !== confirmPassword) {
            setError("The passwords you set do not match.");
            return;
        }

        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        try {
            // Send json data to backend -> userController.js -> create a new user
            const response = await fetch("/api/users/create-user-with-admin-privileges", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password, role, name, birthday, idNumber, pronouns, bio }),
            });

            const data = await response.json(); 

            if (!response.ok) {
                setError(data.error);
                return;
            }

            setSuccess(true);
        } catch (err) {
            // Get currently logged in user (for logging)
            const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
            await fetch('/api/errors/logError', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                page: '/admin/userMgr/create-account',
                error: err.message + " DETAILS: " + err.stack,
                userId: currentUser.idNumber || 'unknown user',
                remarks: 'Cannot create new account with new ID ' + idNumber + '.',
                })
            });
            setError("Failed to create account. Please try again. ");
        }
    };
    
    // For Help Modal
    useEffect(() => {
        const helpModal = document.getElementById('helpModal');
        if (helpModal) {
        import('bootstrap').then(({ Modal }) => {
            Modal.getOrCreateInstance(helpModal);
        });
        }
    }, []);

    return (
    <div className="account-page-bg">
        {/* Navbar */}
        <nav className="navbar px-5 py-5">
            <ul className="navbar-nav w-100 d-flex flex-row gap-2">
                <li className="nav-item">
                    <button id="return-btn" className="btn btn-primary btn-sm" onClick={() => navigate(-1)}>
                        <i className="bi bi-arrow-left-circle me-1"></i> Return
                    </button>
                </li>
                <li className="nav-item">
                    <Link to="/" className="btn btn-primary btn-sm">
                    <i className="bi bi-house-door-fill me-1" /> Home
                    </Link>
                </li>
                <li className="position-absolute start-50 translate-middle-x">
                    <img src={orglogo} alt="de LAB Salle" className="nav-logo mx-auto d-block" />
                </li>
                <li className="nav-item ms-auto">
                    <button id="help-btn" className="btn btn-primary btn-sm"  data-bs-toggle="modal" data-bs-target="#helpModal">
                        <i className="bi bi-info-circle-fill me-1"></i> Direct user management guidance
                    </button>
                </li>
            </ul>
        </nav>
        <h1 className="mb-4 px-2">Create new account</h1>


        {/* Create new account fields */}
        <div className="container-fluid px-5">
            {/* Error message */}
            { error ? (
                <>
                    <div className="alert alert-danger mx-5 p-2" role="alert">
                        <i className="bi bi-x-circle-fill px-2"></i>
                        <strong>{error}</strong>
                    </div>
                </>   
            ) : null}
            { success ? (
                <>
                    <div className="alert alert-success mx-5 p-2" role="alert">
                        <i className="bi bi-person-fill-check px-2"></i>
                        You have sucessfully created the user <strong>{name}</strong> with ID number <strong>{idNumber}</strong>. You may view it <Link to={`/admin/userMgr/account/${idNumber}`}>here</Link> or along with the other users <a href="/admin/userMgr">here</a>.
                    </div>
                </>   
            ) : null}
            { role === "student" ? (
                <>
                    <div className="alert alert-warning mx-5 p-2" role="alert">
                        <i className="bi bi-exclamation-triangle-fill px-2"></i>
                        Create a student account only if you recevied a valid and verified report or case that a certain user (student) failed to create an account on the Sign-Up/Registration page.
                    </div>
                </>   
            ) : null}
            <div className="container-fluid px-5">
                <form onSubmit={handleSaveChanges} id="create-accnt-form">
                <div className="row">
                    <div className="col-lg-4 col-md-4 col-sm-12">
                        <div className="card p-3 mb-3">
                            <div className="text-center">
                                <label className="form-label" htmlFor='name'>Name</label>
                                <input onChange={(e) => setName(e.target.value)} type="text" id="name" className="h4 text-center fs-4 fw-medium form-control" required/>
                                <div className='text-start'>
                                    <label className="form-label text-center">Role</label>
                                    <div className='form-check'>
                                        <input className="form-check-input" type="radio" name="role" id="labtech" value="labtech" onChange={() => setRole("labtech")} defaultChecked></input>
                                        <label className="form-check-label" htmlFor="labtech">Lab Technician</label>
                                        <br></br>
                                        <input className="form-check-input" type="radio" name="role" id="student" value="student" onChange={() => setRole("student")}></input>
                                        <label className="form-check-label" htmlFor="student">Student</label>
                                    </div>
                                </div>
                                <label className="form-label my-1" htmlFor='bio'>Bio</label>
                                <textarea onChange={(e) => setBio(e.target.value)} id="bio" rows="3" className="mt-2 my-3 text-center text-muted small form-control"></textarea>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-8 col-md-8 col-sm-12 my-0">
                        <div className="card p-3 mb-4">
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label" htmlFor='email'>Email</label>
                                    <input onChange={(e) => setEmail(e.target.value)} type="email" id="email" className='form-control' required/>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label" htmlFor='idNumber'>ID Number</label>
                                    <input onChange={(e) => setIdNumber(e.target.value)} type="text" id="idNumber" className='form-control' maxLength="8" required/>
                                </div>
                                <div className="col-md-6 mb-3">
                                        <label className="form-label" htmlFor='birthday'>Birthday</label>
                                        <input onChange={(e) => setBirthday(e.target.value)} type="date" id="birthday" className='form-control' required/>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label" htmlFor='pronouns'>Pronouns</label>
                                    <select id="pronouns" onChange={(e) => setPronouns(e.target.value)} className='form-select'>
                                        <option value="">No preference</option>
                                        <option value="she/her">she/her</option>
                                        <option value="he/him">he/him</option>
                                        <option value="she/her">she/they</option>
                                        <option value="he/him">he/they</option>
                                        <option value="they/them">they/them</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="card p-3">
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label" htmlFor='password'>Password</label>
                                        <input type="password" onChange={(e) => setPassword(e.target.value)} value={password} id="password" className="form-control fw-bold" required/>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label" htmlFor='confirm-new-pswd'>Confirm Password</label>
                                        <input type="password" onChange={(e) => setConfirmPassword(e.target.value)} value={confirmPassword} id="confirm-new-pswd" className="form-control fw-bold" required/>
                                    </div>
                                </div>
                        </div>
                        <div className="position-relative">
                            <button type="submit" className="btn btn-primary admin-create-account-btn">Save Changes</button>  
                        </div>
                    </div>
                </div>
                </form>
            </div>
        </div>

        { /* Help modal */ }
        <div className="modal fade" id="helpModal" tabIndex="-1" aria-labelledby="helpModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-scrollable modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                    <h1 className="modal-title fs-5" id="helpModalLabel">Direct User Management Guidance</h1>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                    Apart from managing users through this web application, you may also manage them by directly accessing the users database. To access the users database you may either opt in to:
                    <ul>
                        <li>Download the MongoDB Shell program right <a href='https://www.mongodb.com/try/download/shell' target="_blank" rel="noopener noreferrer">here</a>. This might require you to have basic knowledge of the Command Line Interface (CLI) since this is a CLI-based tool.</li>
                        <li>Download the MongoDB Compass program right <a href='https://www.mongodb.com/try/download/compass' target="_blank" rel="noopener noreferrer">here</a>. This is a GUI-based tool allowing for easy MongoDB database management.</li>
                    </ul>
                    Once you have either tools (or both) installed, open any of them and then connect to the database <i>(refer to the internal documentation for administrators as to what MongoDB URI you should input on MongoDB Shell or MongoDB Compass to connect to the database)</i>, then go to the <strong>users</strong> schema.
                    </div>
                    <div className="modal-footer">
                    <button type="button" className="btn btn-primary" data-bs-dismiss="modal">OK</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
};

export default AdminCreateUser;