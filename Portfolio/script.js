// Switch the page to light mode and update the main title
function lightMode() {
    document.body.style.backgroundColor = "#ffffff";
    document.body.style.color = "#111111";
    document.getElementById("main-title").innerHTML = "Goedemorgen! Welkom op mijn portfolio.";
}

// Switch the page to dark mode and update the main title
function darkMode() {
    document.body.style.backgroundColor = "#121212";
    document.body.style.color = "#f5f5f5";
    document.getElementById("main-title").innerHTML = "Welkom in gamer mode.";
}

// Track whether dark mode is currently active
let isDark = false;

// Count how many times the theme toggle button has been clicked
let clickCount = 0;

// Toggle between light and dark mode, count clicks, and show milestone messages
function toggleTheme() {
    const button = document.getElementById("theme-button");
    const message = document.getElementById("theme-message");

    if (isDark === false) {
        darkMode();
        isDark = true;
        button.innerHTML = "Light";
    } else {
        lightMode();
        isDark = false;
        button.innerHTML = "Dark";
    }

    clickCount = clickCount + 1;

    // Check >= 20 before >= 10 so high click counts trigger the 20-click message
    if (clickCount >= 20) {
        message.innerHTML = "Oke, je zit vast als NPC. Disco mode geactiveerd.";
        document.body.style.backgroundColor = "#ff00ff";
        document.body.style.color = "#ffff00";
    } else if (clickCount >= 10) {
        message.innerHTML = "Bro, kies gewoon.";
    }
}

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
