
let amigos = [];

function agregarAmigo() {
  let input = document.getElementById("amigo");
  let nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  amigos.push(nombre);
  input.value = "";
  mostrarLista();
}

function mostrarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    let li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

// Sortear un amigo secreto
function sortearAmigo() {
  let resultado = document.getElementById("resultado");

  if (amigos.length === 0) {
    alert("Por favor ingrese los nombres para iniciar el sorteo");
    return;
  }

  resultado.innerHTML = "";

  let indice = Math.floor(Math.random() * amigos.length);
  let ganador = amigos[indice];

  let li = document.createElement("li");
  li.textContent = "El ganador es: " + ganador;
  resultado.appendChild(li);
}
function limpiarTodo() {
  amigos = [];
  document.getElementById("listaAmigos").innerHTML = "";
  document.getElementById("resultado").innerHTML = "";
}