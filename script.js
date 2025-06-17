if (!localStorage.getItem("users")) {
  let users = [
    { idNumber: 12279153, email: "marr@dlsu.edu.ph", password: "marr1", role: "student" },
    { idNumber: 12212345, email: "meia_go@dlsu.edu.ph", password: "meia2", role: "labtech" },
    { idNumber: 12312345, email: "tremayne@dlsu.edu.ph", password: "tremayne3", role: "student" },
    { idNumber: 12267890, email: "joanna_z_hong@dlsu.edu.ph", password: "joanna4", role: "labtech" },
  ];

  localStorage.setItem("users", JSON.stringify(users));
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector("[user-search]");
  const searchButton = document.getElementById("search-btn");
  const userRowTemplate = document.querySelector("[user-data-template]");
  const userRowContainer = document.querySelector("[user-data-container]");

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
});
