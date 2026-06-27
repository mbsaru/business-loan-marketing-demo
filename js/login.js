const loginForm = document.querySelector("#loginForm");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector(".password-toggle");
const emailInput = document.querySelector("#email");
const rememberInput = document.querySelector(".check-control input");

const rememberedEmail = localStorage.getItem("blmp-remembered-email");
if (rememberedEmail) emailInput.value = rememberedEmail;

function addRipple(event) {
  const button = event.currentTarget;
  const ripple = document.createElement("span");
  const rect = button.getBoundingClientRect();

  ripple.className = "ripple";
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  button.appendChild(ripple);

  window.setTimeout(() => ripple.remove(), 700);
}

document.querySelectorAll(".ripple-button").forEach((button) => {
  button.addEventListener("click", addRipple);
});

passwordToggle.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  passwordToggle.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
  passwordToggle.innerHTML = `<i class="fa-regular ${isHidden ? "fa-eye-slash" : "fa-eye"}"></i>`;
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (rememberInput.checked) {
    localStorage.setItem("blmp-remembered-email", emailInput.value);
  } else {
    localStorage.removeItem("blmp-remembered-email");
  }
  const button = loginForm.querySelector(".primary-button");
  button.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i><span>Signing in</span>';
  button.disabled = true;
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 220ms ease";
  window.setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 220);
});
