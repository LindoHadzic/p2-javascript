const colors = ["red", "green", "blue"];
let index = 0;

function changecolor() {
    let text = document.getElementById("text");
    text.style.color = colors[index];
    index = (index + 1) % colors.length;
}