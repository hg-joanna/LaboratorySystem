if (!localStorage.getItem("users")) {
  let users = [
    { email: "marr@dlsu.edu.ph", password: "marr1", role: "student" },
    { email: "meia_go@dlsu.edu.ph", password: "meia2", role: "labtech" },
    { email: "tremayne@dlsu.edu.ph", password: "tremayne3", role: "student" },
    { email: "joanna_z_hong@dlsu.edu.ph", password: "joanna4", role: "labtech" },
  ];
  localStorage.setItem("users", JSON.stringify(users));
}


$(document).ready(function () {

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

  // LAB SELECTION 
  let selectedLab = null;

  $(".lab-card").on("click", function () {
    $(".lab-card").removeClass("selected"); // Remove previous selection
    $(this).addClass("selected"); // Highlight selected
    selectedLab = $(this).find(".lab-name").text().trim(); // Get lab name
    console.log("Selected lab:", selectedLab);
  });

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

  // GROUP RESERVATION TOGGLE   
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

// VIEW SEATS BUTTON 
$(".view-seats-btn").on("click", function () {
  const selectedDate = $("#date-input").val().trim();
  const selectedTime = $timeInput.val().trim();
  const $reserveError = $("#reserve-error");
  $reserveError.addClass("d-none").text("");

  // Validate inputs
  if (!selectedLab) {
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

  // Rservation ID based on current date and time
  const reservationId = "RSV" + Date.now();

  const reservation = {
    reservationId, // save it!
    email: currentUser.email,
    lab: selectedLab,
    date: selectedDate,
    time: selectedTime,
    qty: $groupToggle.is(":checked") ? $qtyInput.val() : 1 //If unchecked, qty of seats is 1
  };

  // Save to localStorage
  let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
  reservations.push(reservation);
  localStorage.setItem("reservations", JSON.stringify(reservations));

  // for editing in reserve_2 or edit reservation
  localStorage.setItem("reservationId", reservationId);
  localStorage.setItem("selectedLab", selectedLab);
  localStorage.setItem("selectedDate", selectedDate);
  localStorage.setItem("selectedTime", selectedTime);
  localStorage.setItem("selectedQty", reservation.qty);

  window.location.href = "reserve_2.html";
});


});
