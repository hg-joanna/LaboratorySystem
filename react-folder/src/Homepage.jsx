import { Link, useNavigate } from "react-router-dom";
import "./styles.css"; // your custom CSS
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap 5
import "bootstrap-icons/font/bootstrap-icons.css"; // Bootstrap icons
import logo from './images/logo.png';
import homepagesmiski from './images/homepage_smiski.png';
import pfp from './images/pfp.jpg';

function Homepage() {

    const navigate = useNavigate();

    function userView(){
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

        if (currentUser.role === 'student')
        {
            return 'Student';
        }
           
        else if (currentUser.role === 'labtech')
        {
            return 'Lab Tech';
        }

        else if (currentUser.role === 'admin')
        {
            return 'Admin';
        }
    }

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
            console.error("Logout failed:", error);
        }
    };


    return(
    <div id = "homepagebg">
    <div className="homepage-container">
        <section className="homepage-header">
            <div className="homepage-header-left">
                {/*TODO: Add "Student" or "Lab Technician" */}
                <p id="role-view"> {userView()} View</p>
                {/*TODO: fix style sori*/}
                <button onClick={handleLogout} id="logout-link" className="btn btn-link p-0">Log Out</button>
            </div>

            <div>
                <img src={logo} id = "homepage-logo" alt = "Homepage"/>
            </div>

            <div className="homepage-header-right">
                <Link to= "/account">
                    <img src={pfp} id = "homepage-account" alt = "Account"/>
                </Link>
            </div>
        </section>

        <main className = "homepage-main">

            <section className="homepage-design">
                <img src={homepagesmiski} alt = "Homepage Smiski" />
            </section>

            <section className="homepage-buttons">
     
                <Link to= "/reserve-step1">
                    <button>
                        <i className="bi bi-laptop"></i>
                        <span>Reserve A Lab Slot</span>
                    </button>
                </Link>

                <Link to= "/viewslots">
                    <button> 
                        <i className="bi bi-eye"></i>
                        <span>Slot Availability</span>  
                    </button>
                </Link>

                <Link to= "/searchusers">
                    <button> 
                        <i className="bi bi-search"></i>
                        <span>Search Users</span> 
                    </button>
                </Link>
                
                <Link to= "/reservationlog">
                    <button> 
                        <i className="bi bi-archive"></i>
                        <span>Reservation Log</span> 
                    </button>
                </Link>
        
            </section>
        </main>
    </div>
    </div>
    )
}

export default Homepage;
