// Constantes base (No modificar)
const URL_API = 'https://rickandmortyapi.com/api/character';
const contenedor = document.getElementById('contenedor-personajes');

// INSTRUCCIÓN 1: Función Pura (Arrow Function)
const crearTarjetaHTML = (personaje) => {
    const estadoClase = personaje.status.toLowerCase();
    return `
        <div class="tarjeta">
            <img src="${personaje.image}" alt="${personaje.name}">
            <h3>${personaje.name}</h3>
            <span class="${estadoClase}">${personaje.status}</span>
        </div>
    `;
};

// INSTRUCCIÓN 2: Tubería de datos declarativa
fetch(URL_API)
    .then(respuesta => respuesta.json())
    .then(datos => {
        const tarjetasHTML = datos.results
            .map(personaje => crearTarjetaHTML(personaje))
            .join('');
        
        contenedor.innerHTML = tarjetasHTML;
    })
    .catch(error => {
        console.error('Error al cargar los personajes:', error);
        contenedor.innerHTML = `
            <p style="color: red; text-align: center; grid-column: 1 / -1;">
                Error al cargar los personajes. Por favor intenta más tarde.
            </p>
        `;
    });