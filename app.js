
let numeroSecreto = 0;
let intentos = 0;
let listaDeNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento (elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento () {
    let numeroDeUsuario = parseInt(document.getElementById('IntentoUsuario').value);
    
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento ('p',`Acertaste el numero secreto en ${intentos} ${(intentos == 1) ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{ // El usuario no acerto 
        if (numeroDeUsuario < numeroSecreto) {
            asignarTextoElemento ('p','El numero secreto es mayor')
        } else {
            asignarTextoElemento ('p','El numero secreto es menor')
        } 
    }
    intentos++;
    limpiarCaja()

}

function limpiarCaja () {
    document.querySelector ('#IntentoUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado)
    console.log(listaDeNumerosSorteados)

    if (listaDeNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p','Ya se agotaron todos los numeros disponibles por sortear');
    } else {

        if (listaDeNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();            
        } else {
            listaDeNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}



function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //Limpiar la Caja
    limpiarCaja()
    //Restaurar los textos iniciales del juego 
    //Reiniciar el contador de intentos
    condicionesIniciales()
    //Deshabilitar el boton de Nuevo Juego
    document.querySelector('#reiniciar').setAttribute('disabled','true')
}

condicionesIniciales()

