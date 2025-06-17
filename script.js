// Accounts
if (!localStorage.getItem("users")) {
  let users = [
    { email: "marr@dlsu.edu.ph", password: "marr1", role: "student" },
    { email: "meia_go@dlsu.edu.ph", password: "meia2", role: "labtech" },
    { email: "tremayne@dlsu.edu.ph", password: "tremayne3", role: "student" },
    { email: "joanna_z_hong@dlsu.edu.ph", password: "joanna4", role: "labtech" },
  ];
  localStorage.setItem("users", JSON.stringify(users));
}




// Return button
$(document).ready(function() {
    $('#return_button').on('click', function() {
        history.back();
    });
});




$(document).ready(function () {
    //LOG IN/SIGN UP
    // Enforce only one role checkbox selection (student OR labtech)
    $('input[name="role"]').on('change', function () {
        if ($(this).is(':checked')) {
        $('input[name="role"]').not(this).prop('checked', false); // Uncheck the other
        }
    });

    // SIGN UP HANDLER 
    if ($("#signup-form").length > 0) {
        $("#signup-form").on("submit", function (e) {
        e.preventDefault(); // Prevent page reload

        const email = $("#email").val().trim();
        const password = $("#password").val();
        const confirmPassword = $("#confirmpassword").val();
        const role = $('input[name="role"]:checked').val();

        const $signupError = $("#signup-error");
        $signupError.addClass("d-none").text(""); // Hide error message initially

        // Validate role selected
        if (!role) {
            $signupError.text("Please select your role.").removeClass("d-none");
            return;
        }

        // Validate passwords match
        if (password !== confirmPassword) {
            $("#password, #confirmpassword").css("border", "1px solid red");
            $signupError.text("Passwords do not match!").removeClass("d-none");
            return;
        }

        const userData = { email, password, role }; // Store new user
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Check if email already exists
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            $signupError.text("This email is already registered.").removeClass("d-none");
            return;
        }

        // Save new user to localStorage - to change when database
        users.push(userData);
        localStorage.setItem("users", JSON.stringify(users));

        // Redirect to login page
        window.location.href = "login.html";
        });
    }

    // LOGIN HANDLER
    if ($("#login-email").length > 0 && $("#login-password").length > 0) {
        $("form").on("submit", function (e) {
        e.preventDefault();

        const loginEmail = $("#login-email").val();
        const loginPassword = $("#login-password").val();

        const users = JSON.parse(localStorage.getItem("users")) || [];
        const $loginError = $("#login-error");
        $loginError.addClass("d-none").text("");

        // No users exist
        if (users.length === 0) {
            $loginError.text("No users found. Please sign up first.").removeClass("d-none");
            return;
        }

        // Find matching user
        const matchedUser = users.find(user => user.email === loginEmail && user.password === loginPassword);

        if (matchedUser) {
            // Save session info to localStorage
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("currentUser", JSON.stringify(matchedUser));
            window.location.href = "homepage.html";
        } else {
            $loginError.text("Incorrect email or password.").removeClass("d-none");
        }
        });
    }
    


    // Reserve 1 Page - LAB SELECTION 
    let selectedLab = null;
    $(".lab-card").on("click", function () {
        $(".lab-card").removeClass("selected"); // Remove previous selection
        $(this).addClass("selected"); // Highlight selected
        selectedLab = $(this).find(".lab-name").text().trim(); // Get lab name
        console.log("Selected lab:", selectedLab);
    });

    // Reserve 1 Page - GROUP RESERVATION TOGGLE   
    const $groupToggle = $("#group-toggle");
    const $qtyInput = $("#qty");

    function updateQtyState() {
        if ($groupToggle.is(":checked")) {
        $qtyInput.prop("disabled", false).attr("max", 5); // Enable input
        } else {
        $qtyInput.val(1).prop("disabled", true); // Reset and disable
        }
    }

    updateQtyState(); // On load
    $groupToggle.on("change", updateQtyState); // On toggle




    // View Slots Page & Reserve 1 Page -  TIME SLOT DROPDOWN
    /*Required Intervals of 30 minutes*/

    const times = [
    "08:00 AM - 08:30 AM", "08:30 AM - 09:00 AM",
    "09:00 AM - 09:30 AM", "09:30 AM - 10:00 AM",
    "10:00 AM - 10:30 AM", "10:30 AM - 11:00 AM",
    "11:00 AM - 11:30 AM", "11:30 AM - 12:00 PM",
    "12:00 PM - 12:30 PM", "12:30 PM - 01:00 PM",
    "01:00 PM - 01:30 PM", "01:30 PM - 02:00 PM",
    "02:00 PM - 02:30 PM", "02:30 PM - 03:00 PM",
    "03:00 PM - 03:30 PM", "03:30 PM - 04:00 PM",
    "04:00 PM - 04:30 PM", "04:30 PM - 05:00 PM",
    "05:00 PM - 05:30 PM", "05:30 PM - 06:00 PM"
    ];

    const $dropdown = $("#time-options");
    const $timeInput = $("#time-input");

    // Lists each time slot for dropdown
    times.forEach(function (time) {
        const $li = $("<li>")
        .addClass("dropdown-item")
        .text(time)
        .on("click", function () {
            $timeInput.val(time); // Fill input
            $dropdown.removeClass("show"); // Hide dropdown
        });
        $dropdown.append($li);
    });

    // Show dropdown on focus/click
    $timeInput.on("focus", function () {
        $dropdown.addClass("show");
    });

    // Hide dropdown when clicking outside
    $(document).on("click", function (e) {
        if (!$(e.target).closest(".slct-time").length) {
        $dropdown.removeClass("show");
        }
    });


    // View Slots Page - LAB DROPDOWN
    const labs = ["G404", "G302A", "G302B", "G211", "G210"];

    const $labDropdown = $("#lab-options");
    const $labInput = $("#lab-input");

    labs.forEach(function (lab){
        const $li = $("<li>")
            .addClass("dropdown-item")
            .text(lab)
            .on("click", function () {
                $labInput.val(lab); // Fill input
                $labDropdown.removeClass("show"); // Hide dropdown
            });
        $labDropdown.append($li);
    })

    $labInput.on("focus", function () {
        $labDropdown.addClass("show");
    });

    // Hide dropdown when clicking outside
    $(document).on("click", function (e) {
        if (!$(e.target).closest(".slct-lab").length) {
        $labDropdown.removeClass("show");
        }
    });


    



    /*Entry Validation and Storing to LocalStorage*/
    // View Slots Page - Enter Button
    $(".enter_button").on("click", function(){
        const $reserveError = $("#reserve-error");
        $reserveError.addClass("d-none").text("");
        
        const viewedLab = $("#lab-input").val().trim();

        if (!viewedLab) {
            $reserveError.text("Please select a lab before proceeding.").removeClass("d-none");
            return;
        }

        if (!selectButton()) 
            return;

        const selectedDate = $("#date-input").val().trim();
        const selectedTime = $("#time-input").val().trim();

        // for editing in reserve_2 or edit reservation
        localStorage.setItem("selectedLab", viewedLab);
        localStorage.setItem("selectedDate", selectedDate);
        localStorage.setItem("selectedTime", selectedTime);

        location.reload(); // reload the page to show the booked seats
    });




    // Reserve 1 Page - View Seats Button
    // Check validity and go to the next step (Reserve 2)
    $(".view-seats-btn").on("click", function(){
        const $reserveError = $("#reserve-error");
        $reserveError.addClass("d-none").text("");

        if (!selectedLab) {
            $reserveError.text("Please select a lab before proceeding.").removeClass("d-none");
            return;
        }

        if (!selectButton()) 
            return;
        
        const reservationId = null;
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        const selectedDate = $("#date-input").val().trim();
        const selectedTime = $("#time-input").val().trim();
        const $groupToggle = $("#group-toggle"); 
        const $qtyInput = $("#qty");      

        const reservation = {
            reservationId,
            email: currentUser.email,
            lab: selectedLab,
            date: selectedDate,
            time: selectedTime,
            qty: $groupToggle.is(":checked") ? $qtyInput.val() : 1
        };

        // Save to localStorage
        let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
        reservations.push(reservation);
        localStorage.setItem("reservations", JSON.stringify(reservations));

        // for editing in reserve_2 or edit reservation
        localStorage.setItem("selectedLab", selectedLab);
        localStorage.setItem("selectedDate", selectedDate);
        localStorage.setItem("selectedTime", selectedTime);
        localStorage.setItem("selectedQty", reservation.qty);

        window.location.href = "reserve_2.html";
    });

   
});


// Reservation Details Text
$(document).ready(function () {
    const selectedLab = localStorage.getItem("selectedLab");
    const selectedDate = localStorage.getItem("selectedDate");
    const selectedTime = localStorage.getItem("selectedTime");
    const selectedQty = localStorage.getItem("selectedQty");

    $("#reservation-lab").text(selectedLab);
    $("#reservation-date").text(selectedDate);
    $("#reservation-timeslot").text(selectedTime);
    $("#reservation-seatsQty").text(selectedQty);
});


/*Select Buttons Validation For TIME & DATE*/
function selectButton(){

    const selectedDate = $("#date-input").val().trim();
    const selectedTime = $("#time-input").val().trim();
    
    const $reserveError = $("#reserve-error");
    $reserveError.addClass("d-none").text("");

    // Validate inputs
    if (!selectedDate || !$("#date-input")[0].checkValidity()) {
        $reserveError.text("Please select a valid date before proceeding.").removeClass("d-none");
        return;
    }

    // Restrict to dates from today up to 7 days ahead
    const selectedDateObj = new Date(selectedDate);
    const today = new Date();
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 7);

    selectedDateObj.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    maxDate.setHours(0, 0, 0, 0);

    if (selectedDateObj < today || selectedDateObj > maxDate) {
        $reserveError.text("You can only reserve a seat within the next 7 days from today.").removeClass("d-none");
        return;
    }

    if (!selectedTime) {
        $reserveError.text("Please select a time before proceeding.").removeClass("d-none");
        return;
    }

    // Get current user
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
        $reserveError.text("No user logged in. Please login first.").removeClass("d-none");
        return;
    }

    return true;


}

// Reservation ID based on current date and time
function generateReservationId() {
    return "RSV" + Date.now(); 
}






// Lab Sample Data

const sampleLabData = {
    "G404":
    {
        "2025-06-19":
        {
            "08:00 AM - 08:30 AM": [1, 2, 3],   // seats taken
            "03:30 PM - 04:00 PM": [17]
        },

        "2025-06-20":
        {
            "11:30 AM - 12:00 PM": [30, 31]
        }
    },

    "G302A":
    {
        "2025-06-23":
        {
            "11:30 AM - 12:00 PM": [30, 31],
            "03:30 PM - 04:00 PM": [12, 13, 14, 21, 39, 40]
        }
    },

    "G302B":
    {
        "2025-06-24":
        {
            "05:30 PM - 06:00 PM": [31, 32]
        }
    },

    "G211":
    {
        "2025-06-21":
        {
            "02:30 PM - 03:00 PM": [17, 18]
        }
    },

    
    "G210":
    {
        "2025-06-21":
        {
            "04:30 PM - 05:00 PM": [21, 22],
            "05:30 PM - 06:00 PM": [31, 32]
        }
    }

}


if (!localStorage.getItem("booked_seats")) {
    localStorage.setItem("booked_seats", JSON.stringify(sampleLabData));
}



  // Looping of Seats
$(document).ready(function(){

    const $seat_container = $("#seats");
    const booked_seats_data = JSON.parse(localStorage.getItem("booked_seats")) || {};



    // selected lab by user
    const selectedLab = localStorage.getItem("selectedLab");
    // selected date & time slot by user
    const selectedDate = localStorage.getItem("selectedDate"); 
    const selectedTime = localStorage.getItem("selectedTime");

    const booked_seats = (booked_seats_data[selectedLab]?.[selectedDate]?.[selectedTime] || []).map(Number);


    // for checking in console
    console.log(localStorage.getItem("selectedLab"));
    console.log(localStorage.getItem("selectedDate"));
    console.log(localStorage.getItem("selectedTime"));
    console.log("Booked Seats (Raw):", booked_seats);

    let selectedSeatsArray = [];
    

    for (let i = 0; i < 4; i++) {
        const $row = $("<div>").addClass("seat_row");

        for (let j = 1; j <= 10; j++) {

            /*seat numbering*/
            const seat_no = i * 10 + j;

            /*creating a button seat, then naming convention*/
            const $seat = $("<button>").addClass("seat").text(String(seat_no).padStart(2, '0'))
                        .attr("data-seat", seat_no);;
            $row.append($seat);

            /* if seat, is taken = disabled*/
            if(booked_seats.includes(seat_no))
            {
                $seat.addClass("booked").prop("disabled", true);
            }

            /* space between rows*/
            if (j == 5) {
                $row.append($("<div>"));
            }
        }

        $seat_container.append($row);

        /*division of seats and tables formatting*/
        if (i == 0 || i == 2) {
            const $table_row = $("<div>").addClass("table_rows");
            for (let k = 0; k < 2; k++) {
                const $table = $("<div>").addClass("tables");
                $table_row.append($table);
            }
            $seat_container.append($table_row);
        }

        /*space between 11 and 21's row*/
        if (i == 1) {
            const $spacer = $("<div>").addClass("spacer_table");
            $seat_container.append($spacer);
        }
    }

    /*If seat is chosen, .toggled*/
    $seat_container.on("click", ".seat", function(){

        const selectedQty = parseInt(localStorage.getItem("selectedQty"), 10);
        const currentlyToggledQty = $(".seat.toggled").length;

        if ($(this).hasClass("toggled"))
        {
            $(this).removeClass("toggled");
        }

        else
        {
            if (currentlyToggledQty < selectedQty)
            {
                $(this).addClass("toggled");
            }

            else 
            {
                const $reserveError = $("#reserve-error");
                $reserveError.addClass("d-none").text("");
                $reserveError.text("You can only select up to "+ selectedQty + " seat/s.").removeClass("d-none");

                // make error message disappear
                setTimeout(function () {
                    $reserveError.addClass("d-none").text("");
                }, 2000);
            }
        }

        selectedSeatsArray = $(".seat.toggled").map(function () {
            return $(this).attr("data-seat");
        }).get();

    });

    $(".reservation-confirm").on("click", function(){

        const $reserveError = $("#reserve-error");
        $reserveError.addClass("d-none").text("");

        // check if selected no. of seats is correct
        const selectedQty = parseInt(localStorage.getItem("selectedQty"), 10);
        const selectedCount = $(".seat.toggled").length;

        if (selectedCount < selectedQty) {
            $reserveError.text("Please select " + selectedQty + " seats/s before confirming.").removeClass("d-none");
        
            setTimeout(function () {
                $reserveError.addClass("d-none").text("");
            }, 2000);

            return;
        }
    

        //check if student id is entered
        const studentId = $("#id_number_form").val().trim();

        if (!studentId) {
            $reserveError.text("Please enter your Student ID Number before confirming.").removeClass("d-none");
            
            setTimeout(function () {
                $reserveError.addClass("d-none").text("");
            }, 2000);

            return;
        }


        const anonymous = $("#anonymous-toggle").is(":checked") ? "YES" : "NO";
        const selectedSeats = selectedSeatsArray.join(", ");

        console.log(selectedSeats);

        message =   "<strong> Reservation ID: </strong>" + generateReservationId() +
                    "<br> <strong> Student ID: </strong>" + studentId +
                    "<br> <strong> Lab No: </strong>" + selectedLab +
                    "<br> <strong> Selected Seats: </strong>" + selectedSeats +
                    "<br> <strong> Date: </strong>" + selectedDate +
                    "<br> <strong> Time Slot: </strong>" + selectedTime +
                    
                    "<br> <strong> Anonymous: </strong>" + anonymous; // to edit

        $("#helpModalLabel").text("Reservation Confirmed");
        $("#helpModal .modal-body").html(message);
        $("#helpModal").modal("show");
    });


 
});



// Homepage: Determine if Student or Labtech
// Log out function
$(document).ready(function(){
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!currentUser || isLoggedIn !== "true") {
        window.location.href = "login.html";
        return;
    }

    // displayed in homepage
    if (currentUser.role === "labtech") 
    {
        $("#role-view").text("(Lab Tech View)");
    } 
    else if (currentUser.role === "student") 
    {
        $("#role-view").text("(Student View)");
    }

    // log out & remove items to reset
    $("#logout-link").on("click", function(e) {
        e.preventDefault();
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("currentUser");
        window.location.href = "login.html";
    });
})