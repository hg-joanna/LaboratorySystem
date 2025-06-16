

// Return button
$(document).ready(function() {
    $('#return_button').on('click', function() {
        history.back();
    });
});


// Looping of Seats
$(document).ready(function(){

    const $seat_container = $("#seats");

    for (let i = 0; i < 4; i++) {
        const $row = $("<div>").addClass("seat_row");

        for (let j = 1; j <= 10; j++) {

            /*seat numbering*/
            const seat_no = i * 10 + j;

            /*creating a button seat, then naming convention*/
            const $seat = $("<button>").addClass("seat").text(String(seat_no).padStart(2, '0'));
            $row.append($seat);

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
        $(this).toggleClass("toggled");
    })

    
        
});

function updateSelectedSeats()
{
    var selected = [];

}


/*VIEW SLOTS PAGE & RESERVE 1 PAGE*/

$(document).ready(function(){


    // TIME SLOT DROPDOWN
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


    /*VIEW SLOTS - Select Lab*/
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


    // VIEW SLOTS - Enter Button
    $(".enter_button").on("click", selectButton);

});





/*Select Buttons Validation*/
function selectButton(){

    const selectedDate = $("#date-input").val().trim();
    const selectedTime = $("#time-input").val().trim();
    const viewedLab = $("#lab-input").val().trim();

    const $reserveError = $("#reserve-error");
    $reserveError.addClass("d-none").text("");

    // Validate inputs
    if (!viewedLab) {
        $reserveError.text("Please select a lab before proceeding.").removeClass("d-none");
        return;
    }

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

  }