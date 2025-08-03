import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./styles.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import logo from './images/logo.png';

function AdminUserMgr() {
  const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
  const navigate = useNavigate();

  const [allUsers, setAllUsers] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    fetch("/api/users")
      .then((res) => {
        if (!res.ok) {
          fetch('/api/errors/logError', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
              page: '/admin/userMgr',
              error: "Failed to fetch users",
              userId: currentUser.idNumber || 'unknown user',
              remarks: 'Error thrown with message "Failed to fetch users".',
              })
          });
          throw new Error("Failed to fetch users");
        }
        return res.json();
      })
      .then((data) => {
        const filtered = data.users
          .filter(user => user.idNumber !== currentUser.idNumber && user.role !== "admin") // "Hard block" any user from seeing the admin user account and its details
          .map(user => ({
            ...user,
            profile: `/admin/userMgr/account/${encodeURIComponent(user.idNumber)}`
          }));
        setAllUsers(filtered);
      })
      .catch((err) => {
        fetch('/api/errors/logError', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
            page: '/admin/userMgr',
            error: "Error fetching users: " + err,
            userId: currentUser.idNumber || 'unknown user',
            remarks: 'An error has occured while attempting to fetch/enumerate users for the table to fill up.',
            })
        });
      });
  }, [currentUser]);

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
    <div className="search-users-container">
      {/* NAVBAR */}
      <nav className="navbar px-5 py-5">
        <ul className="navbar-nav w-100 d-flex flex-row gap-2">
          <li className="nav-item">
            <button className="btn btn-primary btn-sm" onClick={() => navigate(-1)}>
              <i className="bi bi-arrow-left-circle me-1"></i> Return
            </button>
          </li>
          <li className="nav-item">
            <Link to="/homepage" className="btn btn-primary btn-sm">
              <i className="bi bi-house-door-fill me-1" /> Home
            </Link>
          </li>
          <li className="position-absolute start-50 translate-middle-x">
            <img src={logo} alt="de LAB Salle" className="nav-logo mx-auto d-block" />
          </li>
          <li className="nav-item ms-auto">
              <button id="help-btn" className="btn btn-primary btn-sm"  data-bs-toggle="modal" data-bs-target="#helpModal">
                  <i className="bi bi-info-circle-fill me-1"></i> Direct user management guidance
              </button>
          </li>
        </ul>
      </nav>

      {/* USERS TABLE */}
      <div className="container-fluid">
        <h1 className="mb-0">User Manager</h1>
        {/* SEARCH BAR */}
        <div className="container-fluid d-flex justify-content-center align-items-center w-100 my-3">
          <div className="mb-0 gap-2 col-md-9">
            <input
              type="search"
              id="search-input"
              className="txt-fld-wrapper px-2 py-2 w-100 form-control-lg"
              placeholder="Type in the user or user role you want to search..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <small id="searchBoxHelpBlock" class="form-text text-muted">
              Type in any name of any user or their roles on the search box. As you type, the results on the table below will automatically refresh based on what you've already typed.
            </small>
          </div>
        <div className="p-1 mx-3 col-md-2">
          <Link to="/admin/userMgr/create-account" className="btn btn-primary btn-lg">
            <i className="bi bi-person-plus-fill me-1" /> Create new account
          </Link>
        </div>
        </div>
        
      </div>

        <main className="row r1-main gx-6 d-flex justify-content-center py-0">
          <table className="table table-spacing fixed-table" data-user-data-container="true">
            <thead>
              <tr className="table-headers">
                <th className="fixed-col text-center">NAME</th>
                <th className="fixed-col text-center">ROLE</th>
                <th className="fixed-col text-center">ID NUMBER</th>
                <th className="fixed-col text-center">EDIT USER PROFILE (<i className="bi bi-pencil-square"></i>)</th>
              </tr>
            </thead>
            <tbody>
              {allUsers
                .filter(user =>
                  user.name.toLowerCase().includes(searchInput.toLowerCase()) ||
                  user.role.toLowerCase().includes(searchInput.toLowerCase()) ||
                  user.idNumber.includes(searchInput)
                )
                .map((user, index) => (
                  <tr key={index} className="table-data">
                    <td className="text-center name">{user.name}</td>
                    <td className="text-center role">{user.role}</td>
                    <td className="text-center id-number">{user.idNumber}</td>
                    <td className="text-center profile-link">
                      <a href={user.profile}>
                        <i className="bi bi-pencil-square text-black"></i>
                      </a>
                    </td>
                  </tr>
                ))
              }

              {allUsers.length > 0 &&
                allUsers.filter(user =>
                  user.name.toLowerCase().includes(searchInput.toLowerCase()) ||
                  user.role.toLowerCase().includes(searchInput.toLowerCase()) ||
                  user.idNumber.includes(searchInput)
                ).length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center">No users found.</td>
                  </tr>
              )}
            </tbody>
          </table>
        </main>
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
}

export default AdminUserMgr;