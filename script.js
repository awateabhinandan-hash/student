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

function logout() {
    window.location.href = "index.html";
}

/* Section switching */
function showSection(sectionId) {
    let sections = document.querySelectorAll(".section");

    sections.forEach(sec => {
        sec.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");

    if (sectionId === "marks") {
        loadChart();
    }
}

/* Load username */
window.onload = function () {
    let user = localStorage.getItem("user");
    if (user) {
        document.getElementById("welcomeText").innerText = "Welcome " + user + " 👋";
        document.getElementById("profileName").innerText = user;
    }
};

/* Chart */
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