alert("el script ha sido ejecutado correctamente");

const iconosOriginales = ['🐶', '🐱', '🦊', '🐰', '🐼', '🐸', '🐶', '🐱', '🦊', '🐰', '🐼', '🐸'];

let cartas = [];
let primeraCartaIndex = null;
let segundaCartaIndex = null;
let bloqueado = false;
let intentos = 0;
let parejasEncontradas = 0;
let parejasAcertadas = [false, false, false, false, false, false, false, false, false, false, false, false];

function iniciarJuego() {
  cartas = [...iconosOriginales].sort(() => Math.random() - 0.5);
  primeraCartaIndex = null;
  segundaCartaIndex = null;
  bloqueado = false;
  intentos = 0;
  parejasEncontradas = 0;
  parejasAcertadas = [false, false, false, false, false, false, false, false, false, false, false, false];

  document.getElementById('intentos').textContent = intentos;
  document.getElementById('parejas').textContent = parejasEncontradas;

  for (let i = 0; i < 12; i++) {
    const btn = document.getElementById('c' + i);
    btn.textContent = '?';
    btn.className = 'carta';
  }
}

function voltear(index) {
  if (bloqueado || index === primeraCartaIndex || parejasAcertadas[index]) return;

  const btn = document.getElementById('c' + index);
  btn.textContent = cartas[index];
  btn.classList.add('destapada');

  if (primeraCartaIndex === null) {
    primeraCartaIndex = index;
  } else {
    segundaCartaIndex = index;
    comprobarPareja();
  }
}

function comprobarPareja() {
  intentos++;
  document.getElementById('intentos').textContent = intentos;

  if (cartas[primeraCartaIndex] === cartas[segundaCartaIndex]) {
    parejasAcertadas[primeraCartaIndex] = true;
    parejasAcertadas[segundaCartaIndex] = true;

    document.getElementById('c' + primeraCartaIndex).classList.add('emparejada');
    document.getElementById('c' + segundaCartaIndex).classList.add('emparejada');

    parejasEncontradas++;
    document.getElementById('parejas').textContent = parejasEncontradas;

    primeraCartaIndex = null;
    segundaCartaIndex = null;

    if (parejasEncontradas === 6) {
      setTimeout(() => alert('¡Enhorabuena! Has completado el juego en ' + intentos + ' intentos 🎉'), 300);
    }
  } else {
    bloqueado = true;
    setTimeout(() => {
      const btn1 = document.getElementById('c' + primeraCartaIndex);
      const btn2 = document.getElementById('c' + segundaCartaIndex);

      btn1.textContent = '?';
      btn2.textContent = '?';
      btn1.classList.remove('destapada');
      btn2.classList.remove('destapada');

      primeraCartaIndex = null;
      segundaCartaIndex = null;
      bloqueado = false;
    }, 1000);
  }
}

function reiniciarJuego() {
  iniciarJuego();
}

window.onload = iniciarJuego;