const combinacionesGanadoras = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

const casillas = Array.from({ length: 9 }, (_, indice) => {
  const casilla = document.getElementById(`c${indice}`);
  if (!casilla) {
    throw new Error(`No se encontró la casilla c${indice}.`);
  }
  return casilla;
});

const jugadorActualElemento = document.getElementById('jugador-actual');
const turnoTexto = document.getElementById('turno-texto');
const mensajeVictoria = document.getElementById('mensaje-victoria');

if (!jugadorActualElemento || !turnoTexto || !mensajeVictoria || !turnoTexto.firstChild) {
  throw new Error('Faltan elementos necesarios del tablero de tres en raya.');
}

let tablero = Array(9).fill('');
let jugadorActual = 'X';
let partidaTerminada = false;

function marcar(indice) {
  if (
    !Number.isInteger(indice) ||
    indice < 0 ||
    indice >= casillas.length ||
    partidaTerminada ||
    tablero[indice] !== ''
  ) {
    return;
  }

  tablero[indice] = jugadorActual;
  casillas[indice].textContent = jugadorActual;
  casillas[indice].classList.add(jugadorActual.toLowerCase());
  casillas[indice].setAttribute('aria-label', `Casilla ${indice + 1}: ${jugadorActual}`);

  const combinacionGanadora = combinacionesGanadoras.find(combinacion =>
    combinacion.every(posicion => tablero[posicion] === jugadorActual)
  );

  if (combinacionGanadora) {
    partidaTerminada = true;
    combinacionGanadora.forEach(posicion => casillas[posicion].classList.add('ganadora'));
    turnoTexto.firstChild.textContent = 'Partida terminada. Ganador: ';
    mensajeVictoria.textContent = `¡Gana el jugador ${jugadorActual}!`;
    casillas.forEach(casilla => { casilla.disabled = true; });
    return;
  }

  if (tablero.every(casilla => casilla !== '')) {
    partidaTerminada = true;
    turnoTexto.firstChild.textContent = 'Partida terminada. ';
    jugadorActualElemento.textContent = 'Empate';
    mensajeVictoria.textContent = '¡Empate!';
    casillas.forEach(casilla => { casilla.disabled = true; });
    return;
  }

  jugadorActual = jugadorActual === 'X' ? 'O' : 'X';
  jugadorActualElemento.textContent = jugadorActual;
}

function reiniciarPartida() {
  tablero = Array(9).fill('');
  jugadorActual = 'X';
  partidaTerminada = false;
  jugadorActualElemento.textContent = jugadorActual;
  turnoTexto.firstChild.textContent = 'Turno del jugador: ';
  mensajeVictoria.textContent = '';

  casillas.forEach((casilla, indice) => {
    casilla.textContent = '';
    casilla.disabled = false;
    casilla.classList.remove('x', 'o', 'ganadora');
    casilla.setAttribute('aria-label', `Casilla ${indice + 1} vacía`);
  });
}

reiniciarPartida();
