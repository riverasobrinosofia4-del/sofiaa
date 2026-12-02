alert("el script ha sido ejecutado correctamente");

let partidas  = 0;
let ganadas = 0;
let perdidas = 0;
let empates = 0;

function juego(jugador) {
    const opciones = ["piedra", "papel", "tijera"];
    const maquina = opciones[Math.floor(Math.random() * opciones.length)];
    let  mensaje 

    partidas++;
    if (jugador === maquina) {
        mensaje = "Empate";
    empates++;

    } else if (
        (jugador === "piedra" && maquina === "tijera") ||
        (jugador === "papel" && maquina === "piedra") ||
        (jugador === "tijera" && maquina === "papel")
    ) {
        mensaje = "Gana el jugador";
    ganadas++;  
    } else {
        mensaje = "Gana la máquina";
    perdidas++;
    }
    
    
document.getElementById("jugada-jugador").textContent=
'Tu elección: ' + jugador;
// document.getElementById("jugada-maquina").textContent =
// 'La máquina eligió: ' + $(maquina)';
document.getElementById("mensaje").textContent = mensaje;

document.getElementById("marcador").textContent = 
'Partidas jugadas:  ' + partidas;
document.getElementById("ganadas").textContent = "Ganadas:  " + ganadas;
document.getElementById("perdidas").textContent = "Derrotas:  " + perdidas;
document.getElementById("empates").textContent = "Empates:  " + empates;

}

