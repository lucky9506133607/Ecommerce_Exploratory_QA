// Handle login, register, forgot password page switching + API calls
document.addEventListener("DOMContentLoaded", () => {
  const loginPage = document.getElementById("login-page");
  const registerPage = document.getElementById("register-page");
  const forgotPage = document.getElementById("forgot-page");
  const homePage = document.getElementById("home-page");

  function showPage(page) {
    [loginPage, registerPage, forgotPage, homePage].forEach(p => p.classList.add("hidden"));
    page.classList.remove("hidden");
  }

  // Switchers
  document.getElementById("show-register").onclick = () => showPage(registerPage);
  document.getElementById("show-login1").onclick = () => showPage(loginPage);
  document.getElementById("show-login2").onclick = () => showPage(loginPage);
  document.getElementById("show-forgot").onclick = () => showPage(forgotPage);

  // Login
  document.getElementById("login-btn").onclick = async () => {
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;
    let res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({email, password})
    });
    if (res.ok) {
      showPage(homePage);
    } else {
      alert("Login failed");
    }
  };

  // Register
  document.getElementById("register-btn").onclick = async () => {
    const first = document.getElementById("reg-first").value;
    const last = document.getElementById("reg-last").value;
    const email = document.getElementById("reg-email").value;
    const password = document.getElementById("reg-password").value;
    let res = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({first,last,email,password})
    });
    if (res.ok) {
      alert("Account created, please login");
      showPage(loginPage);
    } else {
      alert("Registration failed");
    }
  };

  // Forgot password
  document.getElementById("forgot-btn").onclick = async () => {
    const email = document.getElementById("forgot-email").value;
    let res = await fetch("http://localhost:3000/forgot", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({email})
    });
    if (res.ok) {
      alert("Password reset email sent");
      showPage(loginPage);
    } else {
      alert("Error sending reset");
    }
  };
});
