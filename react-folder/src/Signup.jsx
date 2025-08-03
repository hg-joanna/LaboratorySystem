import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// Styling and image imports
import "./styles.css"; 
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import logo from './images/logo.png';
import smiskilogo from './images/smiski_login.png'

const Signup = () => {
  // Signup states (email, idNumer, password, confirmPassword, role, and error message)
  const [email, setEmail] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate(); // Navigate to login page after successful signup

  const handleRoleChange = (selectedRole) => { // Function to update selected role
    setRole(selectedRole);
  };

  // Function to handle signup submission (form)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear error message after submitting

    if (!role) { 
      setError("Please select your role.");
      return;
    }

    if (!idNumber.trim()) {
      setError("ID Number is required.");
      return;
    }

    if (!/^\d{8}$/.test(idNumber)) {
      setError("ID Number must be exactly 8 digits.");
      return;
    }

    if (!/[0-9]/.test(password)) {
      setError("Password must include at least one number.");
      return;
    }

    if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
      setError("Password must include at least one special character.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      // Send json data to backend -> userController.js -> create a new user
      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role, idNumber }),
      });

      const data = await response.json(); 

      if (!response.ok) {
        setError(data.error || "Signup failed. Email or Id Number may already be in use. Please check and try again.");
        return;
      }

      navigate("/login"); // Redirects to login page
    } catch (err) {
      await fetch('/api/errors/logError', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page: '/signup',
          error: err.message,
          userId: email|| 'unknown user',
          remarks: 'Front end sign up error. Check Server and information provided.',
        })
      });
      setError("Failed to sign up. Please check the information and try again.");
    }
  };

  return (
    <div className="login-page d-flex justify-content-center align-items-center">
      <div className="text-center position-relative mx-auto">
        <img src={logo} alt="Lab de Salle Logo" className="login-logo" />

        <div className="login-container mx-auto px-4 py-3 shadow-lg rounded-4">
          <img src={smiskilogo} alt="Smiski" className="smiski-img" />

          <form onSubmit={handleSubmit} id="signup-form">
            <div className="d-flex align-items-center justify-content-start w-75 mx-auto mb-3">
              <span className="input-group-text icon-addon">
                <i className="bi bi-person"></i>
              </span>
              <input
                type="email"
                className="form-control border-0 border-bottom rounded-0 bg-transparent custom-input"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="d-flex align-items-center justify-content-start w-75 mx-auto mb-3">
              <span className="input-group-text icon-addon">
                <i className="bi bi-credit-card"></i>
              </span>
              <input
                type="text"
                className="form-control border-0 border-bottom rounded-0 bg-transparent custom-input"
                placeholder="Enter ID Number"
                value={idNumber}
                onChange={(e) => setIdNumber(e.target.value)}
                required
              />
            </div>

            <div className="d-flex align-items-center justify-content-start w-75 mx-auto mb-3">
              <span className="input-group-text icon-addon">
                <i className="bi bi-lock"></i>
              </span>
              <input
                type="password"
                className="form-control border-0 border-bottom rounded-0 bg-transparent custom-input"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="d-flex align-items-center justify-content-start w-75 mx-auto mb-3">
              <span className="input-group-text icon-addon">
                <i className="bi bi-lock-fill"></i>
              </span>
              <input
                type="password"
                className="form-control border-0 border-bottom rounded-0 bg-transparent custom-input"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <div className="d-flex align-items-center gap-2 w-75 mx-auto pb-2 small text-muted mb-3 mt-3">
              <p className="mb-0 me-2">I am a</p>
              <input
                type="radio"
                id="isstudent"
                name="role"
                value="student"
                checked={role === "student"}
                onChange={() => handleRoleChange("student")}
              />
              <label htmlFor="isstudent" className="me-3">
                Student
              </label>
            </div>

            {error && <p className="text-danger small mt-2 text-center">{error}</p>}

            <button type="submit" className="btn btn-primary w-50 rounded-pill">
              Sign Up
            </button>

            <p className="text-muted mt-3 small text-center">
              Already have an account? <Link to="/login" className="text-muted custom-link">Log In</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
