const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const fields = form.querySelectorAll("input, textarea");
  fields.forEach(function (field) {
    field.value = field.value.trim();
  });

  if (!form.checkValidity()) {
    status.hidden = false;
    status.classList.add("error");
    status.textContent = "Please fill in all fields with a valid email.";
    return;
  }

  status.hidden = false;
  status.classList.remove("error");
  status.textContent = "Thank you!";
  form.reset();
});
