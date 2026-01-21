function showError(input, message) {
  input.nextElementSibling.innerText = message;
}

function clearError(input) {
  input.nextElementSibling.innerText = "";
}

function togglePassword(id) {
  const field = document.getElementById(id);
  field.type = field.type === "password" ? "text" : "password";
}

// Signup Validation
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullname = document.getElementById("fullname");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const city = document.getElementById("city");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    let isValid = true;

    if (fullname.value.trim() === "") {
      showError(fullname, "Name required");
      isValid = false;
    } else clearError(fullname);

    if (!/^\S+@\S+\.\S+$/.test(email.value)) {
      showError(email, "Invalid email");
      isValid = false;
    } else clearError(email);

    if (!/^\d{10}$/.test(phone.value)) {
      showError(phone, "Enter 10-digit phone number");
      isValid = false;
    } else clearError(phone);

    if (!/^[A-Za-z ]+$/.test(city.value)) {
      showError(city, "City must contain only letters");
      isValid = false;
    } else clearError(city);

    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password.value)) {
      showError(password, "Password must be 8+ chars with letters & numbers");
      isValid = false;
    } else clearError(password);

    if (confirmPassword.value !== password.value) {
      showError(confirmPassword, "Passwords do not match");
      isValid = false;
    } else clearError(confirmPassword);

    if (isValid) {
      localStorage.setItem("userEmail", email.value);
      localStorage.setItem("userPassword", password.value);
      alert("Registration Successful!");
      window.location.href = "SignIn.html";
    }
  });
}

// Signin Validation
const signinForm = document.getElementById("signinForm");
if (signinForm) {
  signinForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const loginEmail = document.getElementById("loginEmail");
    const loginPassword = document.getElementById("loginPassword");

    const storedEmail = localStorage.getItem("userEmail");
    const storedPassword = localStorage.getItem("userPassword");

    if (loginEmail.value !== storedEmail || loginPassword.value !== storedPassword) {
      alert("Invalid credentials");
    } else {
      window.location.href = "travelapp.html";
    }
  });
}