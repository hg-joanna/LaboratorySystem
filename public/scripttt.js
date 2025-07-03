// AJAX VERSION

$(document).ready(function () {
    
    // Return button
    $('#return_button').on('click', function () {
        history.back();
    });

    // Enforce only one role checkbox selection (student OR labtech)
    $('input[name="role"]').on('change', function () {
        if ($(this).is(':checked')) {
            $('input[name="role"]').not(this).prop('checked', false);
        }
    });

    // SIGN UP HANDLER
    if ($("#signup-form").length > 0) {
        $("#signup-form").on("submit", function (e) {
            e.preventDefault();

            const email = $("#email").val().trim();
            const password = $("#password").val();
            const confirmPassword = $("#confirmpassword").val();
            const role = $('input[name="role"]:checked').val();
            const $signupError = $("#signup-error");

            $signupError.addClass("d-none").text(""); // Hide error message initially

            if (!role) {
                $signupError.text("Please select your role.").removeClass("d-none");
                return;
            }

            if (password !== confirmPassword) {
                $("#password, #confirmpassword").css("border", "1px solid red");
                $signupError.text("Passwords do not match!").removeClass("d-none");
                return;
            }

            // Send signup data to backend
            const userData = { email, password, role };
            $.ajax({
                url: "/api/users", // to match backend
                method: "POST",
                contentType: "application/json",
                data: JSON.stringify({ email, password, role }),
                success: function (response) {
                    window.location.href = "login.html";
                },
                error: function (xhr) {
                    const errMsg = xhr.responseJSON?.error || "Signup failed.";
                    $signupError.text(errMsg).removeClass("d-none");
                }
                });
        });
    }

    // LOGIN HANDLER
    if ($("#login-email").length > 0 && $("#login-password").length > 0) {
        $("form").on("submit", function (e) {
            e.preventDefault();

            const loginEmail = $("#login-email").val().trim();
            const loginPassword = $("#login-password").val();
            const $loginError = $("#login-error");

            $loginError.addClass("d-none").text("");

            console.log("Attempting login with:", loginEmail, loginPassword);

            $.ajax({
                url: "/api/users/login",
                method: "POST",
                contentType: "application/json",
                data: JSON.stringify({ email: loginEmail, password: loginPassword }),
                success: function (response) {
                    console.log("Login success:", response);  // DEBUG
                    sessionStorage.setItem("isLoggedIn", "true");
                    sessionStorage.setItem("currentUser", JSON.stringify(response.user));
                    window.location.href = "homepage.html";
                },
                error: function (xhr) {
                    console.log("Login failed:", xhr);  // DEBUG
                    const errMsg = xhr.responseJSON?.message || "Login failed.";
                    $loginError.text(errMsg).removeClass("d-none");
                }
            });
        });
    }

    //RESERVE 1

     let selectedLab = null;
    const $groupToggle = $("#group-toggle");
    const $qtyInput = $("#qty");
    const $timeInput = $("#time-input");
    const $reserveError = $("#reserve-error");

    // Get current user
    const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
    if (!currentUser || !currentUser.idNumber) {
        $reserveError.text("You must be logged in to reserve.").removeClass("d-none");
        return;
    }

    // LAB SELECTION
    $(".lab-card").on("click", function () {
        $(".lab-card").removeClass("selected");
        $(this).addClass("selected");
        selectedLab = $(this).find(".lab-name").text().trim();
    });

    // GROUP RESERVATION TOGGLE
    function updateQtyState() {
        if ($groupToggle.is(":checked")) {
            $qtyInput.prop("disabled", false).attr("max", 5);
        } else {
            $qtyInput.val(1).prop("disabled", true);
        }
    }

    updateQtyState();
    $groupToggle.on("change", updateQtyState);

    // TIME SLOT DROPDOWN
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
    times.forEach(function (time) {
        const $li = $("<li>")
            .addClass("dropdown-item")
            .text(time)
            .on("click", function () {
                $timeInput.val(time);
                $dropdown.removeClass("show");
            });
        $dropdown.append($li);
    });

    $timeInput.on("focus", function () {
        $dropdown.addClass("show");
    });

    $(document).on("click", function (e) {
        if (!$(e.target).closest(".slct-time").length) {
            $dropdown.removeClass("show");
        }
    });

    // View Seats Button - Validate inputs and go to next step
    $(".view-seats-btn").on("click", function () {
        $reserveError.addClass("d-none").text("");

        const selectedDate = $("#date-input").val().trim();
        const selectedTime = $timeInput.val().trim();
        const qty = $groupToggle.is(":checked") ? parseInt($qtyInput.val()) : 1;

        if (!selectedLab || !selectedDate || !selectedTime) {
            $reserveError.text("Please complete all fields before proceeding.").removeClass("d-none");
            return;
        }

        // Store reservation info in sessionStorage (temporarily until reserve_2 confirms seat numbers)
        const reservation = {
            reservationID: null,
            studentID: currentUser.idNumber,
            labNo: selectedLab,
            date: selectedDate,
            timeSlot: selectedTime,
            qty: qty,
            selectedSeats: [],
            anonymous: 0
        };

        sessionStorage.setItem("currentReservation", JSON.stringify(reservation));
        window.location.href = "reserve_2.html";
    });

   
});


// SUPER BROKEN PA ITS NOT RETURNING

//RESERVE_2

// Reservation Details Text
$(document).ready(function () {
    const selectedLab = sessionStorage.getItem("selectedLab");
    const selectedDate = sessionStorage.getItem("selectedDate");
    const selectedTime = sessionStorage.getItem("selectedTime");
    const selectedQty = sessionStorage.getItem("selectedQty");

    /*
    if (!selectedLab || !selectedDate || !selectedTime || !selectedQty) {
        alert("Missing reservation details. Please go back to the previous page.");
        window.location.href = "reserve_1.html";
        return;
    }*/

    $("#reservation-lab").text(selectedLab);
    $("#reservation-date").text(selectedDate);
    $("#reservation-timeslot").text(selectedTime);
    $("#reservation-seatsQty").text(selectedQty);

    // Fetch booked seats from the backend
    $.get("/api/booked-seats", {
        lab: selectedLab,
        date: selectedDate,
        time: selectedTime
    }, function (response) {
        if (response.success) {
            renderSeats(response.bookedSeats); // call seat generation function
        } else {
            $("#reserve-error").removeClass("d-none").text("Error fetching seat data.");
        }
    }).fail(function () {
        $("#reserve-error").removeClass("d-none").text("Server error. Please try again later.");
    });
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


  // Looping of Seats
$(document).ready(function(){


   const $seat_container = $("#seats");
const selectedLab = sessionStorage.getItem("selectedLab");
const selectedDate = sessionStorage.getItem("selectedDate");
const selectedTime = sessionStorage.getItem("selectedTime");

let selectedSeatsArray = [];

// Load booked seats from backend
$.get(`/api/booked-seats?lab=${selectedLab}&date=${selectedDate}&time=${selectedTime}`, function (response) {
    const booked_seats = response.bookedSeats || [];

    for (let i = 0; i < 4; i++) {
        const $row = $("<div>").addClass("seat_row");

        for (let j = 1; j <= 10; j++) {
            const seat_no = i * 10 + j;
            const $seat = $("<button>").addClass("seat").text(String(seat_no).padStart(2, '0')).attr("data-seat", seat_no);
            $row.append($seat);

            if (booked_seats.includes(seat_no)) {
                $seat.addClass("booked").prop("disabled", true)
                      .attr("title", "Reserved").attr("data-bs-toggle", "tooltip");
            }

            if (j == 5) {
                $row.append($("<div>"));
            }
        }

        $seat_container.append($row);

        if (i == 0 || i == 2) {
            const $table_row = $("<div>").addClass("table_rows");
            for (let k = 0; k < 2; k++) {
                $table_row.append($("<div>").addClass("tables"));
            }
            $seat_container.append($table_row);
        }

        if (i == 1) {
            $seat_container.append($("<div>").addClass("spacer_table"));
        }

        $('[data-bs-toggle="tooltip"]').tooltip();
    }
});

    });


    // Reserve 2 Page - Confirm Reservation
    // Confirm Reservation
$(".reservation-confirm").on("click", function () {
    const $reserveError = $("#reserve-error");
    $reserveError.addClass("d-none").text("");

    const selectedQty = parseInt(sessionStorage.getItem("selectedQty"), 10);
    const selectedLab = sessionStorage.getItem("selectedLab");
    const selectedDate = sessionStorage.getItem("selectedDate");
    const selectedTime = sessionStorage.getItem("selectedTime");
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const selectedCount = $(".seat.toggled").length;

    if (selectedCount < selectedQty) {
        $reserveError.text("Please select " + selectedQty + " seat/s before confirming.").removeClass("d-none");
        setTimeout(() => $reserveError.addClass("d-none").text(""), 2000);
        return;
    }

    const studentId = $("#id_number_form").val().trim();
    if (!studentId) {
        $reserveError.text("Please enter your Student ID Number before confirming.").removeClass("d-none");
        setTimeout(() => $reserveError.addClass("d-none").text(""), 2000);
        return;
    }

    const anonymous = $("#anonymous-toggle").is(":checked") ? "YES" : "NO";
    const selectedSeats = $(".seat.toggled").map(function () {
        return parseInt($(this).attr("data-seat"), 10);
    }).get();

    // Prepare reservation data
    const reservationData = {
        reservationId: "RSV" + Date.now(),
        email: currentUser.email,
        studentId: studentId,
        lab: selectedLab,
        date: selectedDate,
        time: selectedTime,
        seats: selectedSeats,
        anonymous: anonymous
    };

    // Send to backend
    $.ajax({
        url: "/api/reservations",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(reservationData),
        success: function (response) {
            if (response.success) {
                // Show success modal
                const message = `
                    <strong> Reservation ID: </strong> ${reservationData.reservationId}
                    <br> <strong> Student ID: </strong> ${studentId}
                    <br> <strong> Lab No: </strong> ${selectedLab}
                    <br> <strong> Selected Seats: </strong> ${selectedSeats.join(", ")}
                    <br> <strong> Date: </strong> ${selectedDate}
                    <br> <strong> Time Slot: </strong> ${selectedTime}
                    <br> <strong> Anonymous: </strong> ${anonymous}
                `;

                $("#helpModalLabel").text("Reservation Confirmed");
                $("#helpModal .modal-body").html(message);
                $("#helpModal").modal("show");
            } else {
                $reserveError.text(response.message || "Reservation failed.").removeClass("d-none");
            }
        },
        error: function () {
            $reserveError.text("Server error. Please try again.").removeClass("d-none");
        }
    });
});



// Homepage: Determine if Student or Labtech
$(document).ready(function(){
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    // displayed in homepage
    if (currentUser.role === "labtech") 
    {
        $("#role-view").text("(Lab Tech View)");
    } 
    else if (currentUser.role === "student") 
    {
        $("#role-view").text("(Student View)");
    }
})

function renderSeats(bookedSeats) {
    const $seat_container = $("#seats");
    let selectedSeatsArray = [];

    for (let i = 0; i < 4; i++) {
        const $row = $("<div>").addClass("seat_row");

        for (let j = 1; j <= 10; j++) {
            const seat_no = i * 10 + j;
            const $seat = $("<button>")
                .addClass("seat")
                .text(String(seat_no).padStart(2, '0'))
                .attr("data-seat", seat_no);

            if (bookedSeats.includes(seat_no)) {
                $seat.addClass("booked").prop("disabled", true)
                    .attr("title", "Already reserved")
                    .attr("data-bs-toggle", "tooltip");
            }

            $row.append($seat);

            if (j === 5) $row.append($("<div>"));
        }

        $seat_container.append($row);

        if (i === 0 || i === 2) {
            const $table_row = $("<div>").addClass("table_rows");
            for (let k = 0; k < 2; k++) {
                $table_row.append($("<div>").addClass("tables"));
            }
            $seat_container.append($table_row);
        }

        if (i === 1) {
            $seat_container.append($("<div>").addClass("spacer_table"));
        }
    }

    $('[data-bs-toggle="tooltip"]').tooltip();

    // Add click handler for seat selection
    $seat_container.on("click", ".seat:not(.booked)", function () {
        const selectedQty = parseInt(sessionStorage.getItem("selectedQty"), 10);
        const currentlyToggledQty = $(".seat.toggled").length;

        if ($(this).hasClass("toggled")) {
            $(this).removeClass("toggled");
        } else {
            if (currentlyToggledQty < selectedQty) {
                $(this).addClass("toggled");
            } else {
                const $reserveError = $("#reserve-error");
                $reserveError.text(`You can only select up to ${selectedQty} seat/s.`).removeClass("d-none");
                setTimeout(() => $reserveError.addClass("d-none").text(""), 2000);
            }
        }
    });
}
