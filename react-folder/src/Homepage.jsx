import { Link } from "react-router-dom";
import "./styles.css"; // your custom CSS
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap 5
import "bootstrap-icons/font/bootstrap-icons.css"; // Bootstrap icons
import logo from './images/logo.png';
import homepagesmiski from './images/homepage_smiski.png';
import pfp from './images/pfp.jpg';

function Homepage() {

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
    }


    return(
    <div id = "homepagebg">
    <div class="homepage-container">
        <section class="homepage-header">
            <div class="homepage-header-left">
                {/*TODO: Add "Student" or "Lab Technician" */}
                <p id="role-view"> {userView()} View</p>
                <Link to="/login" id="logout-link">Log Out</Link>
            </div>

            <div>
                <img src={logo} id = "homepage-logo" />
            </div>

            <div class="homepage-header-right">
                <Link to= "/account">
                    <img src={pfp} id = "homepage-account" />
                </Link>
            </div>
        </section>

        <main class = "homepage-main">

            <section class="homepage-design">
                <img src={homepagesmiski} />
            </section>

            <section class="homepage-buttons">
     
                <Link to= "/reserve-step1">
                    <button>
                        <i class="bi bi-laptop"></i>
                        <span>Reserve A Lab Slot</span>
                    </button>
                </Link>

                <Link to= "/viewslots">
                    <button> 
                        <i class="bi bi-eye"></i>
                        <span>Slot Availability</span>  
                    </button>
                </Link>

                <Link to= "/searchusers">
                    <button> 
                        <i class="bi bi-search"></i>
                        <span>Search Users</span> 
                    </button>
                </Link>
                
                <Link to= "/reservationlog">
                    <button> 
                        <i class="bi bi-archive"></i>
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
