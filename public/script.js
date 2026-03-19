const mainContent = document.getElementById('main-content');

// Función para cambiar de vista (SPA)
async function navegar(modulo) {
    if (modulo === 'unidades') {
        mainContent.innerHTML = `
            <div class="card">
                <h2><i class="fas fa-ruler"></i> Catálogo: Unidades de Medida</h2>
                <form id="form-unidades">
                    <input type="text" id="nombre" placeholder="Nombre (ej. Kilogramo)" required>
                    <input type="text" id="sigla" placeholder="Sigla (ej. kg)" required>
                    <button type="submit">Guardar Unidad</button>
                </form>
                <hr>
                <table id="tabla-unidades" style="width:100%; text-align:left; margin-top:20px;">
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Sigla</th>
                        </tr>
                    </thead>
                    <tbody id="lista-unidades"></tbody>
                </table>
            </div>`;
        
        // Cargar datos actuales
        cargarUnidades();

        // Lógica para guardar
        document.getElementById('form-unidades').onsubmit = async (e) => {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value;
            const sigla = document.getElementById('sigla').value;

            await fetch('/api/unidades', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre, sigla })
            });

            alert('¡Guardado con éxito!');
            cargarUnidades(); // Refrescar tabla
        };
    } else {
        mainContent.innerHTML = `<div class="card"><h2>Módulo: ${modulo}</h2><p>Próximamente...</p></div>`;
    }
}

async function cargarUnidades() {
    const res = await fetch('/api/unidades');
    const unidades = await res.json();
    const lista = document.getElementById('lista-unidades');
    lista.innerHTML = unidades.map(u => `
        <tr>
            <td>${u.nombre}</td>
            <td>${u.sigla}</td>
        </tr>
    `).join('');
}