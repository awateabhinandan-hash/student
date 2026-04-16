// LOGIN
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        localStorage.setItem("user", user);
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid login");
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("user");
    window.location.href = "index.html";
}

// LOAD USER + AUTH CHECK
window.onload = function () {
    let user = localStorage.getItem("user");

    // If on dashboard and no login → redirect
    if (window.location.pathname.includes("dashboard.html") && !user) {
        window.location.href = "index.html";
        return;
    }

    // If elements exist, update UI safely
    let welcomeText = document.getElementById("welcomeText");
    let profileName = document.getElementById("profileName");

    if (user && welcomeText) {
        welcomeText.innerText = "Welcome " + user + " 👋";
    }

    if (user && profileName) {
        profileName.innerText = user;
    }
};

// SECTION SWITCH
function showSection(sectionId) {
    let sections = document.querySelectorAll(".section");

    sections.forEach(sec => sec.classList.remove("active"));

    document.getElementById(sectionId).classList.add("active");

    if (sectionId === "marks") {
        loadChart();
    }
}

// CHART
let chartCreated = false;

function loadChart() {
    if (chartCreated) return;

    const ctx = document.getElementById('marksChart');

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Maths', 'DSA', 'OS'],
            datasets: [{
                label: 'Marks',
                data: [85, 90, 80],
                borderWidth: 1
            }]
        }
    });

    chartCreated = true;
}