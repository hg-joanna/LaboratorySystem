import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./styles.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import pfp from './images/pfp.jpg';
import logo from './images/logo.png';

function SearchUsers() {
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
              page: '/searchusers',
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
            profile: `/account/${encodeURIComponent(user.idNumber)}`
          }));
        setAllUsers(filtered);
      })
      .catch((err) => {
        fetch('/api/errors/logError', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
            page: '/searchusers',
            error: "Error fetching users: " + err,
            userId: currentUser.idNumber || 'unknown user',
            remarks: 'An error has occured while attempting to fetch/enumerate users for the table to fill up.',
            })
        });
      });
  }, [currentUser]);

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
            <Link to="/account">
              <img src={pfp} id="search-users-account" className="float-end w-50" alt="Profile" />
            </Link>
          </li>
        </ul>
      </nav>

      {/* SEARCH BAR */}
      <div className="container-fluid d-flex justify-content-center align-items-center w-100">
        <div className="mb-0 gap-2 col-md-10">
          <input
            type="search"
            id="search-input"
            className="txt-fld-wrapper px-2 py-2 w-100 form-control-lg"
            placeholder="Type in the user or user role you want to search..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <small id="searchBoxHelpBlock" className="form-text text-muted">
            Type in any name of any user or their roles on the search box. As you type, the results on the table below will automatically refresh based on what you've already typed.
          </small>
        </div>
      </div>

      {/* USERS TABLE */}
      <div className="container-fluid py-4">
        <h1 className="mb-0">Search Users</h1>
        <main className="row r1-main gx-6 d-flex justify-content-center">
          <table className="table table-spacing fixed-table" data-user-data-container="true">
            <thead>
              <tr className="table-headers">
                <th className="fixed-col text-center">NAME</th>
                <th className="fixed-col text-center">ROLE</th>
                <th className="fixed-col text-center">ID NUMBER</th>
                <th className="fixed-col text-center">PROFILE LINK (<i className="bi bi-link"></i>)</th>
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
                        <i className="bi bi-link text-black"></i>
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
      </div>
    </div>
  );
}

export default SearchUsers;
