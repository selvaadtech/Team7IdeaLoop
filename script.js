// Simple front-end-only login demo.
// NOTE: There is no backend. Credentials are checked against a demo account
// below purely for illustration — replace with a real auth API call.
const DEMO_USER = { email: "demo@example.com", password: "password123" };

const form = document.getElementById("login-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const remember = document.getElementById("remember");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const message = document.getElementById("form-message");
const toggle = document.getElementById("toggle-password");
const loginView = document.getElementById("login-view");
const welcomeView = document.getElementById("welcome-view");
const welcomeText = document.getElementById("welcome-text");

toggle.addEventListener("click", () => {
  const show = password.type === "password";
  password.type = show ? "text" : "password";
  toggle.textContent = show ? "Hide" : "Show";
  toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
});

function validate() {
  let ok = true;
  emailError.textContent = "";
  passwordError.textContent = "";
  email.classList.remove("invalid");
  password.classList.remove("invalid");

  if (!email.value.trim()) {
    emailError.textContent = "Email is required.";
    ok = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    emailError.textContent = "Enter a valid email address.";
    ok = false;
  }
  if (!password.value) {
    passwordError.textContent = "Password is required.";
    ok = false;
  } else if (password.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    ok = false;
  }
  if (emailError.textContent) email.classList.add("invalid");
  if (passwordError.textContent) password.classList.add("invalid");
  return ok;
}

function showWelcome(userEmail) {
  welcomeText.textContent = `You are signed in as ${userEmail}`;
  loginView.classList.add("hidden");
  welcomeView.classList.remove("hidden");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  message.textContent = "";
  message.className = "message";
  if (!validate()) return;

  const btn = form.querySelector("button[type=submit]");
  btn.disabled = true;
  btn.textContent = "Signing in…";

  // Simulate a network request
  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = "Sign in";
    const userEmail = email.value.trim().toLowerCase();
    if (userEmail === DEMO_USER.email && password.value === DEMO_USER.password) {
      if (remember.checked) localStorage.setItem("loggedInUser", userEmail);
      else sessionStorage.setItem("loggedInUser", userEmail);
      form.reset();
      showWelcome(userEmail);
    } else {
      message.textContent = "Invalid email or password.";
      message.classList.add("error-msg");
    }
  }, 600);
});

document.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("loggedInUser");
  sessionStorage.removeItem("loggedInUser");
  welcomeView.classList.add("hidden");
  loginView.classList.remove("hidden");
});

const existing = localStorage.getItem("loggedInUser") || sessionStorage.getItem("loggedInUser");
if (existing) showWelcome(existing);
