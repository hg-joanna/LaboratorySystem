import { useState, useEffect } from 'react'; // React's page tracker and updater and React's 'side effects' for fetching data from a database or from other source and browser API interaction
import { Link, useNavigate, useParams } from "react-router-dom"; // For route navigation using React's Router DOM
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap 5
import "bootstrap-icons/font/bootstrap-icons.css"; // Bootstrap icons
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // Boostrap events
import defaultPfp from './images/pfp.jpg'; // Default profile picture (if no profile was set by the user [future functionality])
import orglogo from './images/logo.png'; // Website logo
import './styles.css'; // Centralized Website Stylesheet

const AccountPage = () => {    
    // State for loading the currently logged in user/other user (if the school ID is specified) information,
    // edit user detail modes, user associated reservations, and account deletion status
    const [selUser, setSelUser] = useState([]);
    const [typedInPassword, setTypedInPassword] = useState([]);
    const [newPassword, setNewPassword] = useState([]);
    const [confirmPassword, setConfirmPassword] = useState([]);
    const [userReservations, setUserReservations] = useState([]);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isAccountDeleted, setIsAccountDeleted] = useState(false);

    // State for form data, separate from the main user object
    const [formData, setFormData] = useState([]);

    // State for current user role
    const [currentUserRole, loadCurrentUserRole] = useState([]);

    // State for loading and error status
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pwdError, setPwdError] = useState(null);
    const [pwdSuccess, setPwdSuccess] = useState(null);

    // Other variables
    const navigate = useNavigate();
    const loggedInUserId = JSON.parse(sessionStorage.currentUser).idNumber;
    const { uid: userIdParams } = useParams();
    const displayId = userIdParams || loggedInUserId;
    const isOwnProfile = displayId === loggedInUserId;

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                // Fetch user data from the API
                const userResponse = await fetch(`/api/users/${displayId}`);
                if (!userResponse.ok) {
                    throw new Error('User not found.');
                }
                const userData = await userResponse.json();
                setSelUser(userData);

                // Fetch currently logged in user data from the API and populate the currently logged in user's role
                const userRoleResponse = await fetch(`/api/users/${loggedInUserId}`);
                if (!userRoleResponse.ok) {
                    throw new Error('User not found.');
                }
                const userRoleData = await userRoleResponse.json();
                loadCurrentUserRole({
                    role: userRoleData.user.role
                });

                // Populate form with fetched user data
                setFormData({
                    name: userData.user.name || '',
                    bio: userData.user.bio || '',
                    pronouns: userData.user.pronouns || '',
                    birthday: userData.user.birthday ? new Date(userData.user.birthday).toISOString().split('T')[0] : '',
                    pfpLocation: userData.user.pfpLocation || '',
                    idNumber: userData.user.idNumber,
                    email: userData.user.email,
                    role: userData.user.role || ''
                });

                // Fetch reservation data from the API
                const reservationResponse = await fetch(`/api/reservations/user/${userData.user.idNumber}`);
                const reservationData = await reservationResponse.json();
                setUserReservations(reservationData);

            } catch (err) {
                setError(err.message + " DETAILS: " + err.stack);
            } finally {
                setLoading(false);
            }
        };
        
        fetchData();
    }, [loggedInUserId]); // Reruns if loggedInUserId changes

    // For fetching password - THIS METHOD IS NOT SECURE PLEASE CHANGE IT ON FUTURE MCOs.
    const getPassword = async () => {
        try {
            const userResponse = await fetch(`/api/users/${displayId}`);
            if (!userResponse.ok) {
                throw new Error('User not found.');
            }
            const userPswd = await userResponse.json();
            
            return userPswd.user.password;
        } catch (err) {
            setError(err.message + " DETAILS: " + err.stack);
        }
    };

    // For checking and changing passwords - THIS METHOD IS NOT SECURE PLEASE CHANGE IT ON FUTURE MCOs.
    const handleChangePswd = async () => {
        if(pwdError) {
            setPwdError(false);
        }
        const storedPassword = await getPassword();
        if (typedInPassword === "") {
            setPwdError("Please put in a password");    
            return;
        } else if (typedInPassword !== storedPassword) {
            setPwdError("The password you've put in is incorrect.");
            setTypedInPassword("");
            return;
        }

        if (newPassword !== confirmPassword) {
            setPwdError("Your new passwords do not match.");
            setNewPassword("");
            setConfirmPassword("");
            return;
        }
        try {
            const response = await fetch(`/api/users/${formData.idNumber}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password: newPassword })
            });

            if (!response.ok) {
                throw new Error('Failed to update password.');
            }

            setTypedInPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setPwdSuccess("Your password has been changed successfully.");
        } catch (err) {
            setError(err.message + " DETAILS: " + err.stack);
        }
    };

    // For editing user data and Saving changes to the (MongoDB) database
    const handleSaveChanges = async () => {
        try {
            const response = await fetch(`/api/users/${formData.idNumber}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Failed to save changes.');
            }

            const updatedUser = await response.json();
            setSelUser(updatedUser);
            setIsEditMode(false);
        } catch (err) {
            setError(err.message + " DETAILS: " + err.stack);
        }
    };

    // For editing the form data and sending it to the (MongoDB) database
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: value
        }));
    };

    // For deleting the account
    const handleDeleteAccount = async () => {
        try {
            const responseDeleteAssocReservations = await fetch(`/api/reservations/user/${formData.idNumber}`, { method: "DELETE" });
            if (!responseDeleteAssocReservations.ok) throw new Error("Failed to delete reservations associated to the account that's about to get deleted.");

            const responseDeleteAccount = await fetch(`/api/users/${formData.idNumber}`, { method: "DELETE" });
            if (!responseDeleteAccount.ok) throw new Error("Failed to delete account.");

            setIsAccountDeleted(true);
        } catch (err) {
            setError(err.message + " DETAILS: " + err.stack);
        }
    };

    // For resetting the form data when the user decides to cancel all their changes
    const resetFormData = () => {
        setFormData({
            name: selUser.user.name || '',
            bio: selUser.user.bio || '',
            pronouns: selUser.user.pronouns || 'No preference',
            birthday: selUser.user.birthday,
            pfpLocation: selUser.user.pfpLocation || defaultPfp,
            idNumber: selUser.user.idNumber,
            email: selUser.user.email,
            role: selUser.user.role
        });
    };
    
    // For Help Pane ("Offcanvas" Bootstrap Modal)
    useEffect(() => {
        const helpPaneModal = document.getElementById('helpPane');
        if (helpPaneModal) {
        import('bootstrap').then(({ Offcanvas }) => {
            Offcanvas.getOrCreateInstance(helpPaneModal);
        });
        }
    }, []);

    // For Account Deletion Confirmation
    useEffect(() => {
        const deleteAccountModal = document.getElementById('deleteAccountModal');
        if (deleteAccountModal) {
        import('bootstrap').then(({ Modal }) => {
            Modal.getOrCreateInstance(deleteAccountModal);
        });
        }
    }, []);

    // For Cancelling account modification confirmation
    useEffect(() => {
        const cancelChangeProfileModal = document.getElementById('cancelChangeProfileModal');
        if (cancelChangeProfileModal) {
        import('bootstrap').then(({ Modal }) => {
            Modal.getOrCreateInstance(cancelChangeProfileModal);
        });
        }
    }, []);

    // For deleting the account
    useEffect(() => {
        if (isAccountDeleted) {
            const timer = setTimeout(() => {
                navigate("/login");
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [isAccountDeleted, navigate]);

    // Email link to send error message to site owner (my DLSU email)
    let mailtoLink;
    if(error && error.split(" DETAILS: ")[1] !== "") {
        mailtoLink = `mailto:marr_salcedo@dlsu.edu.ph?subject=A/an "${error.split(" DETAILS: ")[0]}" error on the account page&body=The account page has encountered an error here is the stack trace: ${error.split(" DETAILS: ")[1]}`;
    } else if (error) {
        mailtoLink = `mailto:marr_salcedo@dlsu.edu.ph?subject=A/an "${error.split(" DETAILS: ")[0]}" error on the account page&body=The account page has encountered an error. Unfortunately a stack trace cannot be provided as the webpage fails or did not generate one.`;
    }

    if (isAccountDeleted) {
        return (
            <div className="account-page-bg container-fluid px-5 py-5">
                <div className="card p-3 mb-3">
                    <div className="text-center">
                        <img id="org-logo" src={orglogo} alt="De Lab Salle Logo" className="img-fluid my-3 logo col-md-1"></img>
                        <h3 className="mb-2 fw-bold">Farewell, {formData.name}</h3>
                        <p className="mb-2 lead">We extend our deepest gratitude for allowing De Lab Salle to be part of your journey<br></br>in reserving you a lab for your academic needs.</p>
                        <p className="mb-1">Your account has been successfully deleted, but your memories with us remain.</p>
                        <p className="small text-muted">You will be redirected to the login page shortly. We hope to see you again soon!</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
    <div className="account-page-bg">
        {/* Navbar */}
        <nav className="navbar px-5 py-5">
            <ul className="navbar-nav w-100 d-flex flex-row gap-2">
                <li className="nav-item">
                    <button id="return-btn" className="btn btn-primary btn-sm" onClick={() => navigate(-1)}>
                        <i className="bi bi-arrow-left-circle me-1"></i>Return
                    </button>
                </li>
                <li className="nav-item">
                    <Link to="/homepage" className="btn btn-primary btn-sm">
                    <i className="bi bi-house-door-fill me-1" /> Home
                    </Link>
                </li>
                {!error ? (
                    <li className="nav-item ms-auto">
                        <button id="help-btn" className="btn btn-primary btn-sm"  data-bs-toggle="offcanvas" data-bs-target="#helpPane">
                            <i className="bi bi-question-circle-fill me-1"></i>What's this?
                        </button>
                    </li>
                ) : null}
            </ul>
        </nav>
        {/* Conditional Rendering */}
        <div className="container-fluid px-5">
            {/* Different error messages */}
            {error ? (
                <div>
                    <div className="card p-3 mb-3">
                        <div className="text-center">
                            { error.split(" DETAILS: ")[0] == "User not found." ? (
                                <>
                                    <i className="bi bi-person-x-fill mb-3 my-5 fs-1 default_green_icon"></i>
                                    <h4 className="mb-1 my-3 fw-bold">Cannot find this user</h4>
                                    <p className="mb-1 my-3 small">When this happens, it's usually because you are attempting to display a profile page of a certain non-existent user or a certain user that has already been deleted.</p>
                                    <button onClick={() => navigate(-1)} className="btn btn-primary mx-2 my-2">Go back</button>
                                </>
                            ) : error.split(" DETAILS: ")[1] && error.split(" DETAILS: ")[1] !== "" ? (
                                <>
                                    <i className="bi bi-x-circle-fill mb-3 my-5 fs-1 text-danger"></i>
                                    <h4 className="mb-1 text-danger my-3 fw-bold">{error.split(" DETAILS: ")[0]}</h4>
                                    <p className="mb-1 my-3 small">Refreshing this page and/or clearing your cookies and browsing data for this website  might help, otherwise contact the website owner, developers, and/or support person and give them the information below:</p>
                                    <p className="mb-1">{error.split(" DETAILS: ")[1]}</p>
                                    <button onClick={() => navigate(-1)} className="btn btn-success rounded-5 mx-2 my-2">Go back</button>
                                    <a href={mailtoLink} className="btn btn-outline-success rounded-5 mx-2 my-2">Contact owner</a>
                                </>                                
                            ) : (
                                <>
                                    <i className="bi bi-x-circle-fill mb-3 my-5 fs-1 text-danger"></i>
                                    <h4 className="mb-1 text-danger my-3 fw-bold">{error.split(" DETAILS: ")[0]}</h4>
                                    <p className="mb-1 my-3 small">Refreshing this page and/or clearing your cookies and browsing data for this website might help, otherwise contact the website owner, developers, and/or support person.</p>
                                </>
                            ) }
                        </div>
                    </div>
                </div>
            /* Page loading sign */
            ): loading ? (
                <div>
                    <div className="card p-3 mb-3">
                        <div className="text-center">
                            <i className="bi bi-hourglass-split mb-3 my-5 fs-1 default_green_icon" alt="Hourglass (Split) - Waiting icon"></i>
                            <h4 className="mb-1 my-3 fw-bold">Just a moment...</h4>
                        </div>
                    </div>
                </div>
            /* Missing or invalid (school ID) user page */
            ) : !selUser ? (
                <div className="text-info">Cannot find this user<br></br>When this happens, it's usually because you are attempting to display a profile page of a certain non-existent user or a certain user that has already been deleted.</div>
            /* Normal page */
            ) : (
                <div className="container-fluid px-5">
                    <div className="row">
                        {/* Profile Details Column */}
                        <div className="col-lg-4 col-md-4 col-sm-12">
                            <div className="card p-3 mb-3">
                                <div className="text-center">
                                    <img id="org-logo" src={orglogo} alt="De Lab Salle Logo" className="img-fluid mb-3 my-5 logo col-md-3"></img>
                                    <div className="profile-pic-placeholder my-3">
                                        { formData.pfpLocation !== "" ? (
                                            <img src={formData.pfpLocation} alt="Profile" className="rounded-circle img-fluid pfp-img" />
                                        ) : (
                                            <img src={defaultPfp} alt="Profile" className="rounded-circle img-fluid pfp-img" />
                                        )}
                                    </div>
                                    {!isEditMode ? (
                                        /* Page when not in editing mode */
                                        <>
                                            {/* User role mapping */}
                                            <h4 className="mb-1">{formData.name}</h4>
                                            { formData.role === "student" ? (
                                                <p className="text-muted mb-0">Student</p>
                                            ) : formData.role === "labtech" ? (
                                                <p className="text-muted mb-0">Lab technician</p>
                                            ) : (
                                                <p className="text-muted mb-0">Unknown role</p>
                                            )
                                            }
                                            
                                            {/* Formatting when either there is a user bio specified or not */}
                                            { formData.bio !== "" ? (
                                                <p className="text-muted small">{formData.bio}</p>
                                            ) : (
                                                <p className="text-muted small"><i>No biography specified</i></p>
                                            )}

                                            {isOwnProfile ? (
                                                <>
                                                <button onClick={() => setIsEditMode(true)} className="btn btn-primary mx-2">Edit Profile</button>
                                                <button id="delete-account-btn" className="btn btn-danger my-2" data-bs-toggle="modal" data-bs-target="#deleteAccountModal">Delete Account</button>
                                                </>
                                            ) : null }
                                        </>
                                    ) : (
                                        /* Page when in editing mode */
                                        <>
                                            <input onChange={handleInputChange} type="text" id="name" defaultValue={formData.name} className="h4 text-center fs-4 fw-medium form-control"/>
                                            <textarea onChange={handleInputChange} id="bio" defaultValue={formData.bio} className="mt-2 my-3 text-center text-muted small form-control"></textarea>
                                            <button onClick={handleSaveChanges} className="btn btn-primary mx-2">Save Changes</button>
                                            <button className="btn btn-outline-secondary rounded-5" data-bs-toggle="modal" data-bs-target="#cancelChangeProfileModal">Cancel</button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                        {/* Account and Reservations Column */}
                        <div className="col-lg-8 col-md-8 col-sm-12">
                            <div className="card p-3 mb-4">
                                {!isEditMode ? (
                                    <>
                                        <h5>Account Details</h5>
                                    </>
                                ) : (
                                    <>
                                        <h5>Edit Account Details</h5>
                                    </>
                                )}
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label" hidden={isEditMode}>Email</label>
                                        <input type="text" id="email" value={formData.email} className="form-control border-0 fw-bold" readOnly hidden={isEditMode}/>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label" hidden={isEditMode}>ID Number</label>
                                        <input type="text" id="idNumber" value={formData.idNumber} className="form-control border-0 fw-bold" readOnly hidden={isEditMode}/>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Birthday</label>
                                        <input onChange={handleInputChange} type="date" id="birthday" value={formData.birthday} className={`form-control ${!isEditMode ? 'border-0 fw-bold' : ''}`} readOnly={!isEditMode} />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Pronouns</label>
                                        {!isEditMode ? (
                                            <>
                                                <input type="text" id="pronouns" onChange={handleInputChange} defaultValue={formData.pronouns} className="form-control border-0 fw-bold" readOnly hidden={isEditMode}/>
                                            </>
                                        ) : (
                                            <>
                                            <select id="pronouns" onChange={handleInputChange} defaultValue={formData.pronouns} className={`form-select ${!isEditMode ? 'border-0 fw-bold' : ''}`}>
                                                <option value="No preference">No preference</option>
                                                <option value="she/her">she/her</option>
                                                <option value="he/him">he/him</option>
                                                <option value="she/her">she/they</option>
                                                <option value="he/him">he/they</option>
                                                <option value="they/them">they/them</option>
                                            </select>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                            { isEditMode ? (
                                <>
                                <div className="card p-3">
                                    <h5>Change Password</h5>
                                    <div class="row">
                                        <div className="mb-3">
                                            <label className="form-label" >Current Password</label>
                                            <input type="password" onChange={(e) => setTypedInPassword(e.target.value)} defaultValue="" id="current-pswd" className="form-control fw-bold"/>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">New Password</label>
                                            <input type="password" onChange={(e) => setNewPassword(e.target.value)} defaultValue="" id="password" className="form-control fw-bold"/>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Confirm New Password</label>
                                            <input type="password" onChange={(e) => setConfirmPassword(e.target.value)} defaultValue="" id="confirm-new-pswd" className="form-control fw-bold"/>
                                        </div>
                                        <div className="d-grid gap-2">
                                            { pwdError ? (
                                                <p id="pswd-err-msg" className="text-danger m-1"><strong>{pwdError}</strong></p>
                                            ) : null }
                                            { pwdSuccess ? (
                                                <p id="pswd-err-msg" className="text-success m-1"><strong>{pwdSuccess}</strong></p>
                                            ) : null }
                                            <button onClick={handleChangePswd} id="chg-pswd-btn" className="btn btn-primary">Change Password</button>
                                        </div>
                                    </div>
                                </div>
                                </>
                            ) : (
                                <div className="card p-3">
                                    { !isOwnProfile ? (
                                        <h5>
                                            {formData.name}
                                            {formData.name.endsWith('s') ? "'" : "'s"} Lab Reservations
                                        </h5>
                                    ) : (
                                        <h5>My Lab Reservations</h5>
                                    )}
                                    {/* Lab reservations table */}
                                    <div className="table-responsive">
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                <th>Lab</th>
                                                <th>Seats</th>
                                                <th>Quantity</th>
                                                <th>Reservation Details</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {userReservations.length > 0 ? (
                                                    userReservations.map(res => (
                                                        <tr key={res.reservationID || res._id}>
                                                            <td>{res.labNo}</td>
                                                            <td>{res.selectedSeats.join(', ')}</td>
                                                            <td>{res.qty}</td>
                                                            <td>{res.date} at {res.timeSlot}</td>
                                                        </tr>
                                                ))
                                                ) : (
                                                <tr>
                                                    <td colSpan="4">No reservations found.</td>
                                                </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                    {/* <div id="editLabReservationsNotice" className="alert alert-info alert-dismissible fade show" role="alert">
                                        <i className="bi bi-info-circle-fill flex-shrink-0 me-2" aria-label="Info:"></i>
                                        <strong>Notice:</strong>
                                        <br></br>
                                        To view more lab reservations as well as add, remove, and modify existing lab reservations, click the "<strong>Manage lab reservations</strong>" button.
                                        <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close" id="dismiss_editLabReservationsNotice"></button>
                                    </div> */}
                                    { isOwnProfile ? ( // "/reservationlog" should be able to manage your own (current user, regardless of role) reservations
                                        <div className="d-grid gap-2 p-0">
                                            <Link to="/reservationlog" id="manage-lab-reservations-btn" className="btn btn-primary">Manage lab reservations</Link>
                                        </div>
                                    ) : currentUserRole.role === "labtech" ? ( // "/reservationlog/<school ID number of other user's reservation to manage>" should be able to manage other user's reservations (if you're a lab technician)
                                        <div className="d-grid gap-2 p-0"> 
                                            <Link to={`/reservationlog/${formData.idNumber}`} id="manage-lab-reservations-btn" className="btn btn-primary">Manage this user's lab reservations</Link>
                                        </div>
                                    ) : null }
                                
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>

        { /* Help pane (offcanvas) modal */ }
        <div className="offcanvas offcanvas-end" data-bs-scroll="true" data-bs-backdrop="true" tabIndex="-1" id="helpPane" aria-labelledby="helpPaneLabel">
            <div className="offcanvas-header">
                <h5 className="offcanvas-title" id="helpPaneTitle">Account Page Help</h5>
                <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div className="offcanvas-body" id="helpPaneBody">
                <p>This page allows you to view and modify your account details, modify your account profile, as well as deleting your account, and viewing your lab reservations.</p>
                <p>Additonally, you may also view other users' profile and their lab reservations.</p>
                <div id="accountOwnerNotices">
                    <div className="alert alert-info" role="alert">
                        <i className="bi bi-info-circle-fill flex-shrink-0 me-2" aria-label="Info:"></i>
                        <strong>Notice:</strong>
                        <br></br>
                        To view more lab reservations as well as add, remove, and modify existing lab reservations, click the "<strong>Manage lab reservations</strong>" button located on the "<strong>Your Lab Reservations</strong>" pane, just right below the table containing your inital list of lab reservations.
                    </div>
                    {/* Might uncomment and fully implement this feature based on the profile picutre having the same dimensions rule on MCO3/MCO - phase 3
                    
                        <div className="alert alert-warning" role="alert">
                        <i className="bi bi-info-circle-fill flex-shrink-0 me-2" aria-label="Info:"></i>
                        <strong>When picking a profile picture</strong>
                        <br></br>
                        The selected or the specified image must be a square meaning that all of its dimensions (height and width) must be equal.
                    </div> */}
                </div>
            </div>
        </div>

        { /* Account Deletion Confirmation modal */ }
        <div className="modal fade" id="deleteAccountModal" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-labelledby="accountDeletionModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-scrollable modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5 text-danger" id="modalLabel">Delete Account</h1>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                        <h6 className="text-danger"><strong>Are you sure you want to delete your account?</strong></h6>
                        Once you've deleted your account and its associated reservations, it will be permanently deleted. <strong className="text-danger">THIS CANNOT BE UNDONE.</strong>
                        <br></br>
                        <br></br>
                        You will automatically log out after you have deleted your account.
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-danger rounded-5" data-bs-dismiss="modal" id="deleteAcc-button" onClick={() => handleDeleteAccount()}>Yes</button>
                        <button type="button" className="btn btn-primary" data-bs-dismiss="modal">No</button>
                    </div>
                </div>
            </div>
        </div>

        { /* Cancel account profile change confirmation modal */ }
        <div className="modal fade" id="cancelChangeProfileModal" tabIndex="-1" aria-labelledby="cancelChangeProfileModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-scrollable modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5" id="modalLabel1">Cancel Edit Profile Details</h1>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                        Once you cancel, the changes/edits you've just made to your profile will not be saved.
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-outline-secondary rounded-5" id="cancel-button" data-bs-dismiss="modal" onClick={() => {resetFormData(); setPwdSuccess(false); setPwdError(false); setIsEditMode(false);}}>Discard changes and cancel</button>
                        <button type="button" className="btn btn-primary" data-bs-dismiss="modal">Keep editing</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
};

export default AccountPage;
