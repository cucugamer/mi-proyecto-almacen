const content = document.getElementById('main-content');

const routes = {
    'conceptos': '<h2>Catálogo de Conceptos</h2>...',
    'unidades': `
        <h2>Unidades de Medida</h2>
        <form id="form-unidades">
            <input type="text" id="nombre" placeholder="Nombre (ej. Kilogramo)" required>
            <button type="submit">Guardar</button>
        </form>
        <ul id="lista-unidades"></ul>`,
    // Agregar las demás rutas aquí
};

function navigate(route) {
    content.innerHTML = routes[route] || '<h2>404 - No encontrado</h2>';
    if(route === 'unidades') cargarUnidades();
}

async function cargarUnidades() {
    const res = await fetch('/api/unidades');
    const data = await res.json();
    const lista = document.getElementById('lista-unidades');
    lista.innerHTML = data.map(u => `<li>${u.nombre}</li>`).join('');
}