let listaNumeroSorteados = [];
let numeroSecreto = numeroRandom();
let intentos = 1;


console.log('El numero secreto es: ' + numeroSecreto);

function verificarIntento() {
  let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
  if(numeroSecreto === numeroDeUsuario) {
    asignarTextoElemento('p', `Acertaste en ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}`);
    document.getElementById('reiniciar').removeAttribute('disabled');
  } else {
    if(numeroDeUsuario > numeroSecreto){
    asignarTextoElemento('p', 'Te pasaste, el numero secreto es menor');
  } else {
    asignarTextoElemento('p', 'Te quedaste corto, el numero secreto es mayor');
  }
  intentos++;
    limpiarCaja();
}
return;

}

function limpiarCaja(){
    let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value = '';
}

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;
return;
}

function numeroRandom() {
    let numeroGenerado = Math.floor(Math.random() * 10) + 1;

    console.log(numeroGenerado);
    console.log(listaNumeroSorteados);
  if( listaNumeroSorteados.length === 10) {
        asignarTextoElemento('p', 'Ya no hay mas numeros para sortear');
        
    } else{
    if (listaNumeroSorteados.includes(numeroGenerado)) {
        return numeroRandom();
    } else {
        listaNumeroSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
  }
}


 function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del numero secreto ');
 asignarTextoElemento('p', 'Elegi un numero del 1 al 10');
 numeroSecreto = numeroRandom();
    intentos = 1;
 }

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.getElementById('reiniciar').setAttribute('disabled', 'disabled');
}

condicionesIniciales();

