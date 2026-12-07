let budget = 100;
let product = 60;

// Haal het element op budget op uit het HTML bestand
let resultaat = document.getElementById("budget");

if (budget >= product) {
    resultaat.innerHTML = "U heeft genoeg geld";
    resultaat.style.color = "green";
}else{
    resultaat.innerHTML = "U heeft te weinig geld";
    resultaat.style.color = "red";
}