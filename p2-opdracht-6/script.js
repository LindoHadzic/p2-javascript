function kleur_aanpassen () {

//Haal het element titel op uit het HTML document en sla het op in de de variabele "titel"
let titel = document.getElementById("titel")
//Pas de titel naar de kleur rood door .style.color te gebruiken
titel.style.color = "red";
//Pas de titel naar de kleur rood door .style.color te gebruiken
titel.innerHTML = "<b>Inhoud aangepast!</b>";
}

kleur_aanpassen();