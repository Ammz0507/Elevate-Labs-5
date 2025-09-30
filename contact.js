const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');
function validateEmail(email) {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
  return regex.test(email);
}
form.addEventListener('submit', function (e) {
  e.preventDefault();
  let valid = true;
  if (nameInput.value.trim() === '') {
    nameError.textContent = "Name is required.";
    valid = false;
  } else {
    nameError.textContent = "";
  }
  if (emailInput.value.trim() === '') {
    emailError.textContent = "Email is required.";
    valid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    emailError.textContent = "Please enter a valid email.";
    valid = false;
  } else {
    emailError.textContent = "";
  }
  if (messageInput.value.trim() === '') {
    messageError.textContent = "Message is required.";
    valid = false;
  } else {
    messageError.textContent = "";
  }
  if (valid) {
    formSuccess.textContent = "Your message has been sent (not really, demo only)!";
    form.reset();
    setTimeout(() => {
      formSuccess.textContent = "";
    }, 4000);
  } else {
    formSuccess.textContent = "";
  }
});
