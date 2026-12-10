
function darkMode() {
   let element = document.body;
   element.classList.toggle("dark-mode");
}

let numeroSegreto = Math.floor(Math.random() * 100) + 1;
console.log("Numero segreto:", numeroSegreto); 

let cars = ["Lancia", "bmw", "mercedes", "lamborghini", "dacia"]
cars.length
let numeri = []
function guessingGame(event){
    event.preventDefault();
    let numero = parseInt(document.getElementById("input").value);
    let messaggio = document.getElementById("messaggio");

    if (isNaN(numero)) {
        messaggio.textContent = "Inserisci un numero valido!";
        return;
    }
    numeri.push(numero);
    document.getElementById("numeri-inseriti").textContent = numeri.join(" - ");
    if (numero === numeroSegreto) {
      messaggio.textContent = "Hai indovinato!";
    } else if (numero < numeroSegreto) {
       messaggio.textContent = "Troppo basso! Riprova.";
    } else {
      messaggio.textContent = "Troppo alto! Riprova.";
    }
    
}