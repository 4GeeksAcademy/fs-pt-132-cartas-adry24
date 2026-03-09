import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function azar() {
  //write your code here
  //function azar(){
    let palo = ["diamantes", "picas", "treboles", "corazones"];
    let simbolo = ["♦", "♠", "♣", "♥"];
    let valor = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

    let paloaleatorio = Math.floor(Math.random() * 4);
    let valoraleatorio = Math.floor(Math.random() * 13);

    let carta = document.getElementById("carta");

    carta.className = "card " + palo[paloaleatorio];

    document.getElementById("numero").innerHTML = valor[valoraleatorio];
    document.getElementById("simboloArriba").innerHTML = simbolo[paloaleatorio];
    document.getElementById("simboloAbajo").innerHTML = simbolo[paloaleatorio];
  //}
};
