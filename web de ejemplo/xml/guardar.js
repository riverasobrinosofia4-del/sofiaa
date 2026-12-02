let listaUsuarios = [];


function agregarUsuario(nombre) {
    nombre: document.getElementById("nombre").value;
    email: document.getElementById("email").value;
    edad: document.getElementById("edad").value;

}

listaUsuarios.push(usuario);

let contenido = JSON.stringify(listaUsuarios, null, 2);

document.getElementById("resultado").textContent = contenido;