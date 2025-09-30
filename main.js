let color = prompt("Введите цвет (Красный, Жёлтый, Зелёный):");

let redLight = document.getElementById("red");
let yellowLight = document.getElementById("yellow");
let greenLight = document.getElementById("green");
let message = document.getElementById("message");

redLight.style.background = "red";
yellowLight.style.background = "yellow";
greenLight.style.background = "green";

redLight.classList.remove("active");
yellowLight.classList.remove("active");
greenLight.classList.remove("active");

if (color === "Красный") {
  redLight.classList.add("active");
  message.innerText = "STOP";
} else if (color === "Жёлтый" || color === "Желтый") {
  yellowLight.classList.add("active");
  message.innerText = "WAIT";
} else if (color === "Зелёный" || color === "Зеленый") {
  greenLight.classList.add("active");
  message.innerText = "GO";
} else {
  message.innerText = "Введите: Красный, Жёлтый или Зелёный";
}