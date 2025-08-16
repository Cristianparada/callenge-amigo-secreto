// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


let amigos = [];

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();
    if (nombre) {
        amigos.push(nombre);
        console.log(`Amigo agregado: ${nombre}`);
        mostrarAmigos();
        input.value = "";
    } else {
        alert("Por favor, inserte un nombre.");
        console.log("El nombre no puede estar vacío o nulo.");
    }
}


function mostrarAmigos() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    for (let i = 0; i < amigos.length; i++) {
        const nuevaListaHtml = document.createElement("li");
        nuevaListaHtml.textContent = amigos[i];
        lista.appendChild(nuevaListaHtml);
    }
}

function sortearAmigo(){
    if( amigos.length > 0) {
        const amigoElegido = amigos[Math.floor(Math.random() * amigos.length)];
           
        const resultado = document.getElementById("resultado");
        resultado.innerHTML = "";
        const nuevaListaHtml = document.createElement("li");
        nuevaListaHtml.textContent = `El amigo secreto es: ${amigoElegido}`;
        resultado.appendChild(nuevaListaHtml);
        console.log('Amigo secreto elegido:', amigoElegido);
        
    } else{
        alert("Por favor, agregue amigos antes de sortear.");
    }
    }