if (!localStorage.getItem("user")) {
  location.href = "login.html";
}

let currentUser = localStorage.getItem("user");

let apps = JSON.parse(localStorage.getItem("apps_" + currentUser)) || [];

function save() {
  localStorage.setItem("apps_" + currentUser, JSON.stringify(apps));
}

function render() {
  let list = document.getElementById("list");
  if (!list) return;

  let search = document.getElementById("search")?.value.toLowerCase() || "";
  let filter = document.getElementById("filter")?.value || "";

  list.innerHTML = "";

  let filtered = apps.filter(a =>
    (a.company || "").toLowerCase().includes(search) &&
    (filter === "" || (a.status || "").trim() === filter.trim())
  );

  let totalEl = document.getElementById("total");
  let selectedEl = document.getElementById("selected");

  if (totalEl) totalEl.innerText = apps.length;
  if (selectedEl) {
    selectedEl.innerText = apps.filter(a => a.status === "Selected").length;
  }

  if (filtered.length === 0) {
    list.innerHTML = "<p>No applications found</p>";
    return;
  }

  filtered.forEach((app, i) => {
    list.innerHTML += `
      <div class="card">
        <h3>${app.company || "N/A"}</h3>
        <p>Role: ${app.role || "N/A"}</p>
        <p>Status: ${app.status || "Applied"}</p>
        <p>Date: ${app.date || "-"}</p>
        <button onclick="editApp(${i})">Edit</button>
        <button onclick="deleteApp(${i})">Delete</button>
      </div>
    `;
  });
}

function addApplication(e) {
  e.preventDefault();

  let company = document.getElementById("company").value;
  let role = document.getElementById("role").value;
  let status = document.getElementById("status").value;
  let date = document.getElementById("date").value;

  let index = localStorage.getItem("editIndex");

  let app = { company, role, status, date };

  if (index !== null) {
    apps[index] = app;
    localStorage.removeItem("editIndex");
  } else {
    apps.push(app);
  }

  save();
  location.href = "dashboard.html";
}

function deleteApp(i) {
  apps.splice(i, 1);
  save();
  render();
}

function editApp(i) {
  localStorage.setItem("editIndex", i);
  location.href = "addApplication.html";
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

window.onload = function () {
  let index = localStorage.getItem("editIndex");

  if (index !== null && document.getElementById("company")) {
    let app = apps[index];

    if (app) {
      document.getElementById("company").value = app.company;
      document.getElementById("role").value = app.role;
      document.getElementById("status").value = app.status;
      document.getElementById("date").value = app.date;
    }
  }
};

render();