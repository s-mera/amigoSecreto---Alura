// Array para almacenar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    const input = document.getElementById('nombreAmigo');
    const nombre = input.value.trim();
    
    // Validar que el nombre no esté vacío
    if (nombre === '') {
        mostrarError('Por favor, ingresa un nombre válido');
        return;
    }
    
    // Validar que el nombre no se repita
    if (amigos.includes(nombre)) {
        mostrarError('Este nombre ya está en la lista');
        return;
    }
    
    // Agregar el nombre al array
    amigos.push(nombre);
    
    // Limpiar el input
    input.value = '';
    
    // Actualizar la lista visual
    actualizarLista();
    
    // Limpiar mensajes de error
    limpiarResultado();
}

// Función para actualizar la lista visual de amigos
function actualizarLista() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    if (amigos.length === 0) {
        lista.innerHTML = '<li style="text-align: center; color: #666; border: none; background: transparent;">No hay amigos agregados</li>';
        return;
    }
    
    amigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${amigo}`;
        lista.appendChild(li);
    });
}

// Función para sortear un amigo secreto
function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    
    // Validar que haya al menos un amigo en la lista
    if (amigos.length === 0) {
        mostrarError('Agrega al menos un amigo para realizar el sorteo');
        return;
    }
    
    // Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];
    
    // Mostrar el resultado
    resultado.className = '';
    resultado.innerHTML = `🎉 Tu amigo secreto es: <br><strong>${amigoSorteado}</strong>`;
}

// Función para mostrar errores
function mostrarError(mensaje) {
    const resultado = document.getElementById('resultado');
    resultado.className = 'error';
    resultado.textContent = `❌ ${mensaje}`;
}

// Función para limpiar el área de resultado
function limpiarResultado() {
    const resultado = document.getElementById('resultado');
    resultado.className = '';
    resultado.textContent = '';
}

// Función para reiniciar el juego
function reiniciarJuego() {
    // Vaciar el array de amigos
    amigos = [];
    
    // Limpiar el input
    document.getElementById('nombreAmigo').value = '';
    
    // Actualizar la lista visual
    actualizarLista();
    
    // Limpiar el área de resultado
    limpiarResultado();
}

// Permitir agregar amigos presionando Enter
document.getElementById('nombreAmigo').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        agregarAmigo();
    }
});

// Inicializar la lista al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    actualizarLista();
});