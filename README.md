# ccapdev_mco

1. Open sign/login page and press F12 to open console.

Copy paste the code below to have user data:
let users = [
  { email: "marr@dlsu.edu.ph", password: "marr1", role: "student" },
  { email: "meia_go@dlsu.edu.ph", password: "meia2", role: "labtech" },
  { email: "tremayne@dlsu.edu.ph", password: "tremayne3", role: "student" },
  { email: "joanna_z_hong@dlsu.edu.ph", password: "joanna4", role: "labtech" },
];
localStorage.setItem("users", JSON.stringify(users));

2. Make a new account or login with already existing details.


