const failedMessage = document.querySelector(".failed-to-authenticate-message");

const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");

const emailValidation = document.createElement("p");
const textEmailValidation = document.createTextNode("Email tidak valid");
emailValidation.setAttribute("class", "alert");
emailValidation.appendChild(textEmailValidation);

const passwordValidation = document.createElement("p");
const textPasswordValidation = document.createTextNode("Password tidak valid");
passwordValidation.setAttribute("class", "alert");
passwordValidation.appendChild(textPasswordValidation);

const loginBtn = document.querySelector('#login-btn');

// emailInput.addEventListener("input", (e) => {
//   if (e.target.value.length > 0) {
//     e.target.parentElement.querySelector(".alert").remove();
//   }
// });

// passwordInput.addEventListener("input", (e) => {
//   if (e.target.value.length > 0) {
//     e.target.parentElement.querySelector(".alert").remove();
//   }
// });

let token = localStorage.getItem('token')

if(token) {
  window.location.href = "/admin"
}

async function authenticate() {
  if (!checkEmail(emailInput.value)) {
    emailInput.after(emailValidation);
    return false;
  }

  if (!checkPassword(passwordInput.value)) {
    passwordInput.after(passwordValidation);
    return false;
  }

  let data;
  let token;

  const response = await fetch("http://localhost:3000/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: emailInput.value,
      password: passwordInput.value,
    }),
  });

  if (response.status === 404 || response.statusText === "Not Found" || response.status === 401) {
    failedMessage.style.display = "block";
  }

  data = await response.json();

  if (data.token) {
    token = data.token
    localStorage.setItem('token', token)

    loginBtn.textContent="Loading..."

    window.location.href="/admin"
  }
}

function checkEmail(email) {
  if (!email.split("").includes("@")) {
    return false;
  }

  if (
    email.startsWith("@") ||
    email.startsWith(".") ||
    email.endsWith(".") ||
    email.endsWith("@")
  ) {
    return false;
  }

  const addIndex = email.indexOf("@");
  const dotIndex = email.indexOf(".");

  if (dotIndex - addIndex <= 1) return false;

  return true;
}

function checkPassword(password) {
  if (password === "" || password.length < 5) {
    return false;
  }

  let hasUpper = false;
  let hasLower = false;
  let hasNumber = false;

  for (let i = 0; i < password.length; i++) {
    const charCode = password[i];
    const eachCharCode = password.charCodeAt(i);

    if (eachCharCode > 97 || eachCharCode < 120) {
      hasLower = true;
    }
    if (eachCharCode > 65 || eachCharCode < 90) {
      hasUpper = true;
    }
    if (eachCharCode > 48 || eachCharCode < 57) {
      hasNumber = true;
    }

    if (hasLower && hasUpper && hasNumber) break;
  }

  return hasUpper && hasLower && hasNumber;
}
