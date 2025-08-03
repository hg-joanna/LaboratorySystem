import { useState, useEffect } from 'react'; 
import { Link, useNavigate, useParams } from "react-router-dom";

// Webpage styling, image, and other asset imports
import "bootstrap/dist/css/bootstrap.min.css"; 
import "bootstrap-icons/font/bootstrap-icons.css"; 
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import defaultPfp from './images/pfp.jpg'; 
import orglogo from './images/logo.png'; 
import './styles.css';

function AdminAccountPage() {    
    // State for loading the currently logged in user/other user (if the school ID is specified) information,
    // edit user detail modes, user associated reservations, and account deletion status
    const [selUser, setSelUser] = useState([]);
    const [password, setPassword] = useState([]);
    const [confirmPassword, setConfirmPassword] = useState([]);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isAccountDeleted, setIsAccountDeleted] = useState(false);

    // State for form data, separate from the main user object
    const [formData, setFormData] = useState([]);

    // State for loading and error status
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pwdError, setPwdError] = useState(null);
    const [pwdSuccess, setPwdSuccess] = useState(null);
    const [inputError, setInputError] = useState(null);

    // Other variables
    const navigate = useNavigate();
    const loggedInUserId = JSON.parse(sessionStorage.getItem("currentUser")).idNumber;
    const { uid: userIdParams } = useParams();
    const displayId = userIdParams || loggedInUserId;

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            // Get currently logged in user (for logging)
            const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
            try {
                // Fetch user data from the API
                const userResponse = await fetch(`/api/users/${displayId}`);
                if (!userResponse.ok) {
                    await fetch('/api/errors/logError', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                        page: '/admin/userMgr/account',
                        error: "User not found",
                        userId: currentUser.idNumber || 'unknown user',
                        remarks: 'Error thrown with message "User Not found".',
                        })
                    });
                    throw new Error('User not found.');
                }
                const userData = await userResponse.json();

                setSelUser(userData);
                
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

            } catch (err) {
                await fetch('/api/errors/logError', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                    page: '/admin/userMgr/account',
                    error: err.message + " DETAILS: " + err.stack,
                    userId: currentUser.idNumber || 'unknown user',
                    remarks: 'An error occured retrieving user details and its associated reservations.',
                    })
                });            
                setError(err.message + " DETAILS: " + err.stack);
            } finally {
                setLoading(false);
            }
        };
        
        fetchData();
    }, [loggedInUserId, displayId]); // Reruns if loggedInUserId changes

    // For checking and changing passwords
    const handleChangePswd = async (e) => {
        // Get currently logged in user (for logging)
        const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
        e.preventDefault();
        if (pwdError) {
            setPwdError(false);
        }
        if (pwdSuccess) {
            setPwdSuccess(false);
        }

        if (password !== confirmPassword) {
            setPwdError("Your new passwords do not match.");
            return;
        }

        if (password === "" || password.length === 0 || password == null) {
            setPwdError("Your new passwords cannot be empty.");
            return;
        }

        try {
            const response = await fetch(`/api/users/${formData.idNumber}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    currentPassword: "",
                    newPassword: password,
                    confirmNewPassword: confirmPassword,
                    role: 'admin'
                })
            });

            if (!response.ok) {
                const err_message = await response.json();
                setPwdError(err_message.error);
                return;
            }

            setPassword("");
            setConfirmPassword("");
            setPwdSuccess("Your password has been changed successfully.");
        } catch (err) {
            await fetch('/api/errors/logError', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                page: '/admin/userMgr/account',
                error: err.message + " DETAILS: " + err.stack,
                userId: currentUser.idNumber || 'unknown user',
                remarks: 'An error occured updating password.',
                })
            });
            setPwdError(err.message + " DETAILS: " + err.stack);
        }
    };


    // For editing user data and Saving changes to the (MongoDB) database
    const handleSaveChanges = async () => {
        // Get currently logged in user (for logging)
        const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
        if (inputError) {
            setInputError(false);
        }

        if(!formData.email?.trim()) {
            setInputError("You need to put in a new email address, otherwise click 'Cancel' if you decide not to change it.");
            return;
        }

        if(!formData.idNumber?.trim()) {
            setInputError("You need to put in a new ID number, otherwise click 'Cancel' if you decide not to change it.");
            return;
        }

        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            setInputError("Please enter a valid email address.");
            return;
        }

        if(!/^\d+$/.test(formData.idNumber)) {
            setInputError("Please enter a valid ID Number.");
            return;
        }
        
        try {
            const response = await fetch(`/api/users/${displayId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                await fetch('/api/errors/logError', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                    page: '/admin/userMgr/account',
                    error: "Failed to save changes.",
                    userId: currentUser.idNumber || 'unknown user',
                    remarks: 'Error thrown with message "Failed to save changes".',
                    })
                });
                throw new Error('Failed to save changes.');
            }

            const updatedUser = await response.json();
            if(displayId !== formData.idNumber) {
                navigate(`/admin/userMgr/account/${formData.idNumber}`);
            } else {
                setSelUser(updatedUser);
            }
            setIsEditMode(false);
        } catch (err) {
            await fetch('/api/errors/logError', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                page: '/admin/userMgr/account',
                error: err.message + " DETAILS: " + err.stack,
                userId: currentUser.idNumber || 'unknown user',
                remarks: 'An error occured saving changes for user with ID ' + currentUser.idNumber + '.',
                })
            });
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
        // Get currently logged in user (for logging)
        const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
        try {
            const responseDeleteAssocReservations = await fetch(`/api/reservations/user/${formData.idNumber}`, { method: "DELETE" });
            if (!responseDeleteAssocReservations.ok) {
                await fetch('/api/errors/logError', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                    page: '/admin/userMgr/account',
                    error: "Failed to delete reservations associated to the account that's about to get deleted.",
                    userId: currentUser.idNumber || 'unknown user',
                    remarks: 'Cannot delete all associated reservations to the user that is about to get deleted.',
                    })
                });
                throw new Error("Failed to delete reservations associated to the account that's about to get deleted.");
            }

            const responseDeleteAccount = await fetch(`/api/users/${formData.idNumber}`, { method: "DELETE" });
            if (!responseDeleteAccount.ok) {
                await fetch('/api/errors/logError', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                    page: '/admin/userMgr/account',
                    error: "Failed to delete account.",
                    userId: currentUser.idNumber || 'unknown user',
                    remarks: 'Cannot delete the currently logged in account.',
                    })
                });
                throw new Error("Failed to delete account.");
            }
            setIsAccountDeleted(true);
        } catch (err) {
            await fetch('/api/errors/logError', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                page: '/admin/userMgr/account',
                error: err.message + " DETAILS: " + err.stack,
                userId: currentUser.idNumber || 'unknown user',
                remarks: 'An error occured deleting the user with ID ' + currentUser.idNumber + '.',
                })
            });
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
    
    // For Help Modal
    useEffect(() => {
        const helpModal = document.getElementById('helpModal');
        if (helpModal) {
        import('bootstrap').then(({ Modal }) => {
            Modal.getOrCreateInstance(helpModal);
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
                fetch("/api/users/logout", {
                    method: "POST",
                    credentials: "include",
                });

                sessionStorage.removeItem("isLoggedIn");
                sessionStorage.removeItem("currentUser");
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
        <h1 className="mb-4 px-2">User Manager</h1>
        {/* Conditional Rendering */}
        <div className="container-fluid px-5">
            {/* Different error messages */}
            {error ? (
                <div>
                    <div className="card p-3 mb-3">
                        <div className="text-center">
                            { error.split(" DETAILS: ")[0] === "User not found." ? (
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
            /* Deleted account confirmation */
            ) : isAccountDeleted ? (
                <div className="card p-3 mb-3">
                    <div className="text-center">
                        <i className="bi bi-trash3-fill default_green_icon mb-3 my-5 fs-1"></i>
                        <h4 className="mb-1 my-3 fw-bold">Account deleted sucessfully.</h4>
                        <button onClick={() => navigate(-1)} className="btn btn-primary mx-2 my-2">Go back</button>
                    </div>
                </div>
            /* Normal page */
            ) : (
                <div className="container-fluid px-5">
                    <div className="row">
                        {/* Profile Details Column */}
                        <div className="col-lg-4 col-md-4 col-sm-12">
                            <div className="card p-3 mb-3">
                                <div className="text-center">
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
                                            { formData.role === "student" ? (
                                                <>
                                                    <h4 className="mb-1">{formData.name}</h4>
                                                    <p className="text-muted mb-0">Student</p>
                                                </>
                                            ) : formData.role === "labtech" ? (
                                                <>
                                                    <h4 className="mb-1">{formData.name}</h4>
                                                    <p className="text-muted mb-0">Lab technician</p>
                                                </>
                                            ) : formData.role === "admin" ? (
                                                <>
                                                    <h4 className="mb-1">Administrator</h4>
                                                </>
                                            ) : (
                                                <>
                                                    <h4 className="mb-1">{formData.name}</h4>
                                                    <p className="text-muted mb-0">Unknown role</p>
                                                </>
                                            )
                                            }
                                            
                                            {/* Formatting when either there is a user bio specified or not */}
                                            { formData.bio !== "" ? (
                                                <p className="text-muted small">{formData.bio}</p>
                                            ) : (
                                                <p className="text-muted small"><i>No biography specified</i></p>
                                            )}

                                            {formData.role !== "admin" ? (
                                                <>
                                                <button onClick={() => setIsEditMode(true)} className="btn btn-primary mx-2">Edit Profile</button>
                                                <button id="delete-account-btn" className="btn btn-danger my-2" data-bs-toggle="modal" data-bs-target="#deleteAccountModal">Delete Account</button>
                                                </>
                                            ) : null }
                                        </>
                                    ) : (
                                        /* Page when in editing mode */
                                        <>
                                            <input onChange={handleInputChange} type="text" id="name" defaultValue={formData.name} className="h4 text-center fs-4 fw-medium form-control" required/>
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
                                        <h5>Account Details</h5>
                                ) : (
                                        <h5>Edit Account Details</h5>
                                )}
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Email</label>
                                        <input onChange={handleInputChange} type="email" id="email" value={formData.email} className={`form-control ${!isEditMode ? 'border-0 fw-bold' : ''}`} readOnly={!isEditMode}/>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">ID Number</label>
                                        <input onChange={handleInputChange} type="text" id="idNumber" value={formData.idNumber} className={`form-control ${!isEditMode ? 'border-0 fw-bold' : ''}`} readOnly={!isEditMode} maxlength="8"/>
                                    </div>
                                    { formData.role !== "admin" ? (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">Birthday</label>
                                                <input onChange={handleInputChange} type="date" id="birthday" value={formData.birthday} className={`form-control ${!isEditMode ? 'border-0 fw-bold' : ''}`} readOnly={!isEditMode} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">Pronouns</label>
                                                {!isEditMode ? (
                                                    <>
                                                        <input type="text" id="pronouns" onChange={handleInputChange} defaultValue={formData.pronouns?.trim() ? formData.pronouns : "No preference"} className="form-control border-0 fw-bold" readOnly hidden={isEditMode}/>
                                                    </>
                                                ) : (
                                                    <>
                                                    <select id="pronouns" onChange={handleInputChange} defaultValue={formData.pronouns?.trim() ? formData.pronouns : "No preference"} className={`form-select ${!isEditMode ? 'border-0 fw-bold' : ''}`}>
                                                        <option value="">No preference</option>
                                                        <option value="she/her">she/her</option>
                                                        <option value="he/him">he/him</option>
                                                        <option value="she/her">she/they</option>
                                                        <option value="he/him">he/they</option>
                                                        <option value="they/them">they/them</option>
                                                    </select>
                                                    </>
                                                )}
                                            </div>
                                        </>
                                    ) : null}
                                    <p id="pswd-err-msg" className="text-danger m-1" hidden={!inputError}><strong>{inputError}</strong></p>
                                </div>
                            </div>
                            { isEditMode ? (
                                <>
                                <div className="card p-3">
                                    <h5>Change Password</h5>
                                    <form onSubmit={handleChangePswd} id="change-pswd-form">
                                        <div className="row">
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">New Password</label>
                                                <input type="password" onChange={(e) => setPassword(e.target.value)} value={password} id="password" className="form-control fw-bold" required/>
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">Confirm New Password</label>
                                                <input type="password" onChange={(e) => setConfirmPassword(e.target.value)} value={confirmPassword} id="confirm-new-pswd" className="form-control fw-bold" required/>
                                            </div>
                                            <div className="d-grid gap-2">
                                                { pwdError ? (
                                                    <p id="pswd-err-msg" className="text-danger m-1"><strong>{pwdError}</strong></p>
                                                ) : null }
                                                { pwdSuccess ? (
                                                    <p id="pswd-err-msg" className="text-success m-1"><strong>{pwdSuccess}</strong></p>
                                                ) : null }
                                                <button type="submit" id="chg-pswd-btn" className="btn btn-primary">Change Password</button>
                                            </div>
                                        </div>
                                    </form>

                                </div>
                                </>
                            ) : null }
                        </div>
                    </div>
                </div>
            )}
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
                        Once you've deleted your account, it will be permanently deleted. All your reservations will be permanently deleted as well. <strong className="text-danger">THIS CANNOT BE UNDONE.</strong>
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
                        <button type="button" className="btn btn-outline-secondary rounded-5" id="cancel-button" data-bs-dismiss="modal" onClick={() => {resetFormData(); setPwdSuccess(false); setPwdError(false); setIsEditMode(false); setInputError(false);}}>Discard changes and cancel</button>
                        <button type="button" className="btn btn-primary" data-bs-dismiss="modal">Keep editing</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
};

export default AdminAccountPage;