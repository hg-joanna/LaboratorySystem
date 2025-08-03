import { Link } from "react-router-dom"; 
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import './styles.css';
import logo from './images/logo.png';

function AccessDenied() {
    return (
        <div className="account-page-bg">
            <nav className="navbar px-5 py-5">
                <ul className="navbar-nav w-100 d-flex flex-row gap-2">
                    <li className="nav-item">
                         <Link id="return-btn" className="btn btn-primary btn-sm" to="/">
                            <i className="bi bi-arrow-left-circle me-1"></i>Return
                        </Link>
                    </li>
                    <li className="position-absolute start-50 translate-middle-x">
                        <img src={logo} alt="de LAB Salle" className="nav-logo mx-auto d-block" />
                    </li>
                </ul>
            </nav>
            <div className="container-fluid px-5">
                <div className="card p-3 mb-3">
                    <div className="text-center">
                        <i className="bi bi-lock-fill mb-3 my-5 fs-1 text-danger"></i>
                        <h4 className="mb-1 my-3 fw-bold text-danger">You don't have permission to view and/or access this</h4>
                        <p className="mb-1 my-3 small">You must login with an account that has sufficient permissions or privileges first before viewing and/or accessing this feature/page.</p>
                        <Link to="/" className="btn btn-primary mx-2 my-2">Go back</Link>
                    </div>
                </div>
                
            </div>
        </div>
    );
};

export default AccessDenied;
