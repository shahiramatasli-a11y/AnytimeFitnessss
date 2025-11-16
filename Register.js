document.getElementById("trialForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form reload

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const program = document.getElementById("program").value;

  // Validation
  if (!name || !email || !phone || !program) {
    alert("Please fill in all fields.");
    return;
  }

  if (!/^[A-Za-z\s]+$/.test(name)) {
    alert("Name should only contain letters.");
    return;
  }

  if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    alert("Invalid email format.");
    return;
  }

  if (!/^\d{10,12}$/.test(phone)) {
    alert("Phone number should be 10–12 digits.");
    return;
  }

  // Show success modal
  const modal = new bootstrap.Modal(document.getElementById("successModal"));
  modal.show();

  // Reset form after showing modal
  e.target.reset();
});
