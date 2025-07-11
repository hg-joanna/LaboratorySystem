import { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import "./styles.css";
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap 5
import "bootstrap-icons/font/bootstrap-icons.css"; // Bootstrap icons
import defaultPfp from './images/pfp.jpg';
import './styles.css';

const AccountPage = () => {    
    const [email, setEmail] = useState("");
    const [_id, setuid] = useState("");
    const [selUser, setSelUser] = useState("");
    const [userReservations, setUserReservations] = useState([]);
    const [isEditMode, setIsEditMode] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const postLogin = async () => {
            try {
                const response = await fetch("/api/users/login", {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, _id }),
                });
                const data = await response.json();
            } catch (err) {
                console.error("Login fetch failed:", err);
            }
        };

        postLogin();
    }, [email, _id]);
    
    // State for form data, separate from the main user object
    const [formData, setFormData] = useState({
        fullname: '',
        bio: '',
        pronouns: '',
        birthdate: ''
    });

    // State for loading and error status
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loggedInUserId = 0;

    useEffect(() => {
        // Determine which user profile to display from URL parameter or logged-in user
        const params = new URLSearchParams(window.location.search);
        const uid = params.get('id');
        const displayId = uid ? Number(uid) : loggedInUserId;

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

                // Populate form with fetched user data
                setFormData({
                    fullname: userData.fullname || '',
                    bio: userData.bio || '',
                    pronouns: userData.pronouns || 'No preference',
                    birthdate: userData.birthdate ? new Date(userData.birthdate).toISOString().split('T')[0] : '',
                    pfpLocation: userData.pfpLocation || defaultPfp
                });

                // Fetch reservation data for the user
                const reservationsResponse = await fetch(`/api/reservations/${displayId}`);
                const reservationsData = await reservationsResponse.json();
                setUserReservations(reservationsData);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [loggedInUserId]); // Reruns if loggedInUserId changes

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSaveChanges = async () => {
        try {
            const response = await fetch(`/api/users/${selUser.idNumber}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Failed to save changes.');
            }

            const updatedUser = await response.json();
            setSelUser(updatedUser); // Update the main user object with saved data
            setIsEditMode(false);

        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;
    if (!selUser) return <div>User not found.</div>;

    return (
        <div className="account-page-bg">
            {/* Navbar */}
            <nav class="navbar px-5 py-5">
                <ul class="navbar-nav w-100 d-flex flex-row gap-2">
                    <li class="nav-item">
                        <button id="return-btn" class="btn btn-primary btn-sm" onClick={() => navigate(-1)}>
                            <i class="bi bi-arrow-left-circle me-1"></i>Return
                        </button>
                    </li>
                    <li class="nav-item">
                        <Link to="/homepage" className="btn btn-primary btn-sm">
                        <i className="bi bi-house-door-fill me-1" /> Home
                        </Link>
                    </li>
                    <li class="nav-item ms-auto">
                        <button id="help-btn" class="btn btn-primary btn-sm"  data-bs-toggle="offcanvas" data-bs-target="#helpPane">
                            <i class="bi bi-question-circle-fill me-1"></i>What's this?
                        </button>
                    </li>
                </ul>
            </nav>
            <div className="container-fluid px-5">
                <div className="row">
                    {/* Profile Details Column */}
                    <div className="col-lg-4 col-md-4 col-sm-12">
                        <div className="card p-3 mb-3">
                            <div className="text-center">
                                <img src={formData.pfpLocation} alt="Profile" className="rounded-circle img-fluid pfp-img" />
                                {!isEditMode ? (
                                    <>
                                        <h4 className="mb-1">{selUser.fullname}</h4>
                                        <p className="text-muted mb-0">{selUser.role}</p>
                                        <p className="text-muted small">{selUser.bio}</p>
                                        <button onClick={() => setIsEditMode(true)} className="btn btn-primary mt-3">Edit Profile</button>
                                    </>
                                ) : (
                                    <>
                                        <input type="text" id="fullname" value={formData.fullname} onChange={handleInputChange} className="form-control mt-2" />
                                        <textarea id="bio" value={formData.bio} onChange={handleInputChange} className="form-control mt-2"></textarea>
                                        <button onClick={handleSaveChanges} className="btn btn-primary mt-2">Save Changes</button>
                                        <button onClick={() => setIsEditMode(false)} className="btn btn-secondary mt-2">Cancel</button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                    {/* Account and Reservations Column */}
                    <div className="col-lg-8 col-md-8 col-sm-12">
                        <div className="card p-3 mb-4">
                            <h5>Account Details</h5>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Email</label>
                                    <input type="text" value={selUser.email} className="form-control" readOnly />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">ID Number</label>
                                    <input type="text" value={selUser.idNumber} className="form-control" readOnly />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Birthday</label>
                                    <input type="date" id="birthdate" value={formData.birthdate} onChange={handleInputChange} className="form-control" readOnly={!isEditMode} />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Pronouns</label>
                                    <select id="pronouns" value={formData.pronouns} onChange={handleInputChange} className="form-select" disabled={!isEditMode}>
                                        <option value="No preference">No preference</option>
                                        <option value="She/Her">She/Her</option>
                                        <option value="He/Him">He/Him</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="card p-3">
                            <h5>Lab Reservations</h5>
                            <div className="table-responsive">
                                <table className="table table-bordered">
                                    <thead>
                                        <tr>
                                            <th>Lab</th>
                                            <th>Seat</th>
                                            <th>Request Details</th>
                                            <th>Reservation Details</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {userReservations.length > 0 ? (
                                            userReservations.map(res => (
                                                <tr key={res.reservationReferenceNumber}>
                                                    <td>{res.assignedRoomCode}</td>
                                                    <td>{res.seatNumber}</td>
                                                    <td>{res.requestDetails || 'N/A'}</td>
                                                    <td>{res.date} from {res.timeStart} to {res.timeEnd}</td>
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
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountPage;