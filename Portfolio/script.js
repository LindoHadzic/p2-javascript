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
