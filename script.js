// show login page first
show("login");

// page navigation
function show(id) {
    const pages = document.getElementsByClassName("page");
    for (let i = 0; i < pages.length; i++) {
        pages[i].style.display = "none";
    }
    document.getElementById(id).style.display = "block";
}

// login
function login() {
    show("home");
}

// register
function registerUser() {
    alert("Registered successfully!");
    show("login");
}

// toggle extra info (VERY IMPORTANT FIX)
function toggleInfo(id) {
    const el = document.getElementById(id);
    if (el.style.display === "block") {
        el.style.display = "none";
    } else {
        el.style.display = "block";
    }
}

// motivation bot
function motivate() {
    const messages = [
        "You are strong 👑",
        "You matter 💖",
        "One step at a time 🌸",
        "You are doing great ✨",
        "Rest if needed, but don’t quit 🤍"
    ];
    const random = Math.floor(Math.random() * messages.length);
    document.getElementById("botText").innerText = messages[random];
}
