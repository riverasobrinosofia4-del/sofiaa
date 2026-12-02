function mostrarDireccionesRed() {

    document.getElementById("ip").textContent = "192.168.1.0";

}


function GenerarIpAleatoria() {

    let numero_aleatorio;

    numero_aleatorio = Math.random();
    numero_aleatorio = numero_aleatorio * 253;
    numero_aleatorio = Math.floor(numero_aleatorio);
    numero_aleatorio = numero_aleatorio + 2;

    document.getElementById("ip").textContent = "192.168.1." + numero_aleatorio;
}

function mostrarDireccionRed() {
    document.getElementById("ip").textContent = "192.168.1.0";
    document.getElementById("resultado").textContent = "Esta es la dirección de red inicial (no asignable a dispositivos).";
}

function mostrarPuertaDeEnlace() {
    document.getElementById("ip").textContent = "192.168.1.1";
    document.getElementById("resultado").textContent = "IP del router o puerta de enlace para salir a Internet.";
}

function mostrarBroadcast() {
    document.getElementById("ip").textContent = "192.168.1.255";
    document.getElementById("resultado").textContent = "Dirección de difusión (Broadcast) para enviar paquetes a toda la red.";
}

function mostrarMascara() {
    document.getElementById("ip").textContent = "255.255.255.0";
    document.getElementById("resultado").textContent = "Máscara de subred correspondiente a la notación /24.";
}