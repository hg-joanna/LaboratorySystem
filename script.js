
/* maybe remove this before mco1 submission kasi out of scope?*/

/*Ensures that only one role is chosen when signing up for an account*/
const checkboxes = document.querySelectorAll('input[name="role"]');

checkboxes.forEach(checkbox => {
  checkbox.addEventListener('change', function () {
    if (this.checked) {
      checkboxes.forEach(cb => {
        if (cb !== this) cb.checked = false;
      });
    }
  });
});

/*Checking for password - buggy*/
document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('form');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirm-password');
  const message = document.getElementById('password-error');

  form.addEventListener('submit', function (e) {
    if (password.value !== confirmPassword.value) {
      e.preventDefault(); // Block form submission
      message.textContent = "Passwords do not match.";
    } else {
      message.textContent = ""; // Clear message if they match
    }
  });
});