import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

// Styling and image imports
import "./styles.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import logo from './images/logo.png';
import smiskilogo from './images/smiski_login.png'

const Login = () => {
  // Login states (email, password, and error message)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();
  
  // Check session on page load (pre-fill data if it exists)
  useEffect(() => {

    const storedEmail = localStorage.getItem("rememberedEmail");

    if (storedEmail) { // if there is stored session email
      setEmail(storedEmail);
      setRememberMe(true); // show checkbox as checked
    }
  }, []);


  // Function to handle login submission (form)
  const handleLogin = async (e) => {
  e.preventDefault();
  setLoginError(""); // Clear error message after submitting

  try {
    // Send json data to backend -> userController.js -> /login
    const response = await fetch("/api/users/login", {
      method: "POST", 
      headers: { "Content-Type": "application/json" },
      credentials: 'include', //store session cookie
      body: JSON.stringify({ email, password, rememberMe }),
    });

    const result = await response.json();

    if (!response.ok) {
      // Errror messages based on server response
      if (result.message === "No users found") {
        setLoginError("No user found. Please sign up first.");
      } else if (result.message === "Incorrect email or password") {
        setLoginError("Incorrect email or password.");
      } else {
        setLoginError(result.message || "Login failed.");
      }
      return;
    }

    // Success in logging in -> sends to session storage and navigates to homepage
    sessionStorage.setItem("isLoggedIn", "true");
    sessionStorage.setItem("currentUser", JSON.stringify(result.user));

      //Store email information to be prefilled next time -> password still inputted
    if (rememberMe) {
      localStorage.setItem("rememberedEmail", email);
    } else {
      //Do nothing if not checked
    }

    navigate("/homepage");
  } catch (err) {
    await fetch('/api/errors/logError', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        page: '/login',
        error: err.message,
        userId: email|| 'unknown user',
        remarks: 'Front end login error. Check Server and information provided.',
      })
    });

    setLoginError("Login failed. Please check the information and try again.");
  }
};


   return (
    <div className="login-page d-flex justify-content-center align-items-center">
      <div className="text-center position-relative mx auto">
        <img src={logo} alt="Lab de Salle Logo" className="login-logo" />

        <div className="login-container mx-auto px-4 py-3 shadow-lg rounded-4">
          <img src={smiskilogo} alt="Smiski" className="smiski-img" />

          <form onSubmit={handleLogin}>
            {/* Email Field */}
            <div className="d-flex align-items-center justify-content-start w-75 mx-auto mb-3">
              <span className="input-group-text bg-transparent border-0 border-bottom rounded-0">
                <i className="bi bi-person fs-5 text-secondary"></i>
              </span>
              <input
                type="email"
                id="login-email"
                className="form-control border-0 border-bottom rounded-0 bg-transparent custom-input"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password Field */}
            <div className="d-flex align-items-center justify-content-start w-75 mx-auto mb-3">
              <span className="input-group-text bg-transparent border-0 border-bottom rounded-0">
                <i className="bi bi-key fs-5 text-secondary"></i>
              </span>
              <input
                type="password"
                id="login-password"
                className="form-control border-0 border-bottom rounded-0 bg-transparent custom-input"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Remember Me */}
            <div className="d-flex align-items-center w-75 mx-auto pb-1 medium text-muted mb-3">
              <input
                type="checkbox"
                id="remember"
                className="me-2 custom-checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />

              <label htmlFor="remember" className="mb-0">Remember Me</label>
            </div>

            {/* Error Message */}
            {loginError && <p className="text-danger small mt-2 text-center">{loginError}</p>}

            {/* Submit Button */}
            <button type="submit" className="btn btn-primary w-50 rounded-pill">Log In</button>

            <p className="text-muted mt-3 small text-center">
              Don't have an account? <Link to="/signup" className="text-muted custom-link">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
