
let cart = [];

function addToCart(item) {
cart.push(item);
document.getElementById("cart").innerHTML =
cart.map(i => "<li>" + i + "</li>").join("");
}

function checkout() {
alert("Checkout erfolgreich! Produkte kommen mit Motivation.");
cart = [];
document.getElementById("cart").innerHTML = "";
}

function saveProgress() {
let weight = document.getElementById("weight").value;
document.getElementById("progress").innerText =
"Gespeichert! Dein Gewicht: " + weight + " kg";
}
