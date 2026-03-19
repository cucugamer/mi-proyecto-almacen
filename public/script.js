// Función para cambiar entre secciones
async function navegar(seccion) {
    const main = document.getElementById('main-content');
    
    // Títulos amigables para cada sección
    const titulos = {
        'conceptos': 'Catálogo de Conceptos',
        'destinos': 'Catálogo de Destinos',
        'productos': 'Inventario de Productos',
        'unidades': 'Unidades de Medida'
    };

    // Generar el formulario según la sección
    let formularioHTML = `
        <div class="card">
            <h2>${titulos[seccion]}</h2>
            <div style="margin-bottom: 20px;">
                <input type="text" id="nombreInput" placeholder="Nombre de ${seccion}">
                ${seccion === 'unidades' ? '<input type="text" id="extraInput" placeholder="Sigla (ej: kg)">' : ''}
                ${seccion === 'productos' ? '<input type="number" id="extraInput" placeholder="Stock Inicial">' : ''}
                <button onclick="guardarDato('${seccion}')" class="btn-primary">
                    <i class="fas fa-plus"></i> Agregar
                </button>
            </div>
            <table border="1" style="width:100%; border-collapse: collapse;" id="tabla-datos">
                <thead>
                    <tr style="background: #f4f4f4;">
                        <th>ID</th>
                        <th>Nombre</th>
                        ${seccion === 'unidades' ? '<th>Sigla</th>' : ''}
                        ${seccion === 'productos' ? '<th>Stock</th>' : ''}
                    </tr>
                </thead>
                <tbody id="cuerpo-tabla">
                    </tbody>
            </table>
        </div>
    `;

    main.innerHTML = formularioHTML;
    cargarDatos(seccion);
}

// Función para traer datos de Aiven a través de tu API
async function cargarDatos(seccion) {
    try {
        const res = await fetch(`/api/${seccion}`);
        const datos = await res.json();
        const tabla = document.getElementById('cuerpo-tabla');
        tabla.innerHTML = '';

        datos.forEach(item => {
            tabla.innerHTML += `
                <tr>
                    <td>${item.id}</td>
                    <td>${item.nombre}</td>
                    ${seccion === 'unidades' ? `<td>${item.sigla}</td>` : ''}
                    ${seccion === 'productos' ? `<td>${item.stock}</td>` : ''}
                </tr>
            `;
        });
    } catch (err) {
        console.error("Error al cargar:", err);
    }
}

// Función para enviar datos a la base de datos
async function guardarDato(seccion) {
    const nombre = document.getElementById('nombreInput').value;
    const extra = document.getElementById('extraInput') ? document.getElementById('extraInput').value : null;

    if (!nombre) return alert("Escribe un nombre");

    const body = { nombre };
    if (seccion === 'unidades') body.sigla = extra;
    if (seccion === 'productos') body.stock = extra || 0;

    try {
        const res = await fetch(`/api/${seccion}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        if (res.ok) {
            document.getElementById('nombreInput').value = '';
            if (document.getElementById('extraInput')) document.getElementById('extraInput').value = '';
            navegar(seccion); // Recargar la tabla
        }
    } catch (err) {
        alert("Error al guardar");
    }
}