function togglePassword(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

function signup(e) {
  e.preventDefault();

  const email = document.getElementById("newUser").value.trim();
  const password = document.getElementById("newPass").value;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    alert("Enter a valid email address");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.username === email)) {
    alert("User already exists");
    return;
  }

  users.push({ username: email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful");
  location.href = "login.html";
}

function login(e) {
  e.preventDefault();

  const email = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Fill all fields");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = users.find(
    u => u.username === email && u.password === password
  );

  if (!user) {
    alert("Invalid email or password");
    return;
  }

  localStorage.setItem("user", email);
  location.href = "dashboard.html";
}

function logout() {
  localStorage.removeItem("user");
  location.href = "login.html";
}