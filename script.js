if (!localStorage.getItem("users")) {
  let users = [
    { idNumber: 12279153, email: "marr@dlsu.edu.ph", password: "marr1", role: "student" },
    { idNumber: 12212345, email: "meia_go@dlsu.edu.ph", password: "meia2", role: "labtech" },
    { idNumber: 12312345, email: "tremayne@dlsu.edu.ph", password: "tremayne3", role: "student" },
    { idNumber: 12267890, email: "joanna_z_hong@dlsu.edu.ph", password: "joanna4", role: "labtech" },
  ];

  localStorage.setItem("users", JSON.stringify(users));
}

if (!localStorage.getItem("reservations")) {
  let reservations = [
    { labNumber: "G404", seat: "16", date: "01/01/2025", time: "00:00 - 01:00", referenceNumber: "1Q4CJ701NNE"},
    { labNumber: "G302A", seat: "35", date: "01/02/2025", time: "01:30 - 02:30", referenceNumber: "RAA2SDGRFYJ"},
    { labNumber: "G302B", seat: "24", date: "01/03/2025", time: "03:00 - 04:00", referenceNumber: "P9OIPVI7BI7"},
    { labNumber: "G211", seat: "24", date: "01/05/2025", time: "00:00 - 01:00", referenceNumber: "GUAGSECMFZ1"},
    { labNumber: "G210", seat: "16", date: "01/06/2025", time: "01:30 - 02:30", referenceNumber: "8SUWTWQNR8J"}
  ];
  localStorage.setItem("reservations", JSON.stringify(reservations));
}

document.addEventListener("DOMContentLoaded", () => {
  const userRowTemplate = document.querySelector("[user-data-template]");
  const userRowContainer = document.querySelector("[user-data-container]");

  const reservationRowTemplate = document.querySelector("[reservation-data-template]");
  const reservationRowContainer = document.querySelector("[reservation-data-container]");

  if (userRowTemplate && userRowContainer) {
    const searchInput = document.querySelector("[user-search]");
    const searchButton = document.getElementById("user-search-btn");
    let userRows = [];
  
    searchButton.addEventListener("click", () => {
      const value = searchInput.value.toLowerCase();
      userRows.forEach(row => {
        const isVisible =
          row.name.toLowerCase().includes(value) ||
          row.email.toLowerCase().includes(value) ||
          row.idNumber.includes(value);
        row.element.classList.toggle("d-none", !isVisible);
      });
    });
  
    const users = JSON.parse(localStorage.getItem("users")) || [];
  
    userRows = users.map(user => {
      const row = userRowTemplate.content.cloneNode(true).children[0];
      const name = row.querySelector("[data-name]");
      const role = row.querySelector("[data-role]");
      const idnumber = row.querySelector("[data-id-number]");
      const profilelink = row.querySelector("[data-profile-link] a");
  
      name.textContent = user.email; // replace with full name if you have it
      role.textContent = user.role;
      idnumber.textContent = user.idNumber;
      profilelink.href = `profile.html?email=${encodeURIComponent(user.email)}`;
  
      userRowContainer.appendChild(row);
  
      return {
        name: name.textContent,
        email: user.email,
        idNumber: user.idNumber.toString(),
        element: row
      };
    });
  }

  /*
  For reservation log/reservation manager,
  it should take into consideration the logged in user.
  Based on the logged in user, the program should list
  all of the reservation the logged in user has.

  That is where the filter comes in. The filter will
  filter the currnet user reversations. 
*/
  
  if (reservationRowTemplate && reservationRowContainer) {
    const labFilter = document.getElementById("lab-filter");
    const dateFilter = document.getElementById("date-filter");
    const timeFilter = document.getElementById("time-filter");
    const searchBtn = document.getElementById("reservation-search-btn");
    
    let reservationRows = [];

    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];

    function renderRows(data) {
        reservationRows = data.map(reservation => {
            const row = reservationRowTemplate.content.cloneNode(true).children[0];
            const labnumber = row.querySelector("[data-lab-number]");
            const seat = row.querySelector("[data-seat]");
            const date = row.querySelector("[data-date]");
            const time = row.querySelector("[data-time]");
            const referencenumber = row.querySelector("[data-reference-number]");
            const reservationlink = row.querySelector("[data-reservation-link] a");

            labnumber.textContent = reservation.labNumber;
            seat.textContent = reservation.seat;
            date.textContent = reservation.date;
            time.textContent = reservation.time;
            referencenumber.textContent = reservation.referenceNumber;
            reservationlink.href = `profile.html?email=${encodeURIComponent(reservation.link)}`;

            reservationRowContainer.appendChild(row);

            return {
                element: row,
                lab: reservation.labNumber,
                date: reservation.date,
                time: reservation.time
            };
        });
    }

    renderRows(reservations);

    searchBtn.addEventListener("click", (e) => {
        e.preventDefault();

        const labValue = labFilter.value;
        const dateValue = dateFilter.value;
        const timeValue = timeFilter.value;

        reservationRows.forEach(reservation => {
            const matchesLab = !labValue || reservation.lab === labValue;
            const matchesDate = !dateValue || reservation.date === dateValue;
            const matchesTime = !timeValue || reservation.time === timeValue;

            const isVisible = matchesLab && matchesDate && matchesTime;
            reservation.element.classList.toggle("d-none", !isVisible);
        });
    });
  }
    
});