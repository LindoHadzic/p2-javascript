function acceptCookies() {
    // Hide the entire cookie banner when accepted
    document.getElementById("cookie-banner").style.display = "none";
}

function refuseCookies() {
    // Change the banner text and toggle button visibility
    document.getElementById("cookie-text").innerText = "Serieus? Het zijn gewoon koekjes.";
    document.getElementById("refuse-button").style.display = "none";
    document.getElementById("refuse-again-button").style.display = "inline-block";
}

function refuseAgain() {
    // Change text again, hide the second refuse button, and rename accept to close
    document.getElementById("cookie-text").innerText = "Oké, dan eet ik ze zelf op.";
    document.getElementById("refuse-again-button").style.display = "none";
    
    let acceptBtn = document.getElementById("accept-button");
    acceptBtn.innerText = "Sluiten";
    // De knop behoudt zijn onclick="acceptCookies()", waardoor hij bij klikken de banner alsnog volledig wegbergt.
}

let hours = new Date().getHours();

const greeting = document.getElementById("greeting");
const header = document.querySelector("header");

let hour = new Date().getHours();

// Determine greeting, emoji, and header color based on the time of day
if (hour < 6) {
    greeting.innerHTML = "Goedenacht 🌙";
    header.style.backgroundColor = "#1b263b";
} else if (hour < 12) {
    greeting.innerHTML = "Goedemorgen ☀️";
    header.style.backgroundColor = "#ffd166";
} else if (hour < 18) {
    greeting.innerHTML = "Goedemiddag 🌤️";
    header.style.backgroundColor = "#72efdd";
} else {
    greeting.innerHTML = "Goedenavond 🌆";
    header.style.backgroundColor = "#9d4edd";
}