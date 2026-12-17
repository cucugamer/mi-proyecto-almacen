# 📦 Mi Proyecto Almacén

Sistema web para la gestión de un almacén: catálogos de **productos**, **conceptos**, **destinos** y **unidades de medida**, con una API REST en Express y base de datos MySQL (Aiven). Proyecto escolar desplegado en Vercel.

- 🎨 Frontend: HTML, CSS y JavaScript puro (sin frameworks)
- ⚙️ Backend: Node.js + Express
- 🗄️ Base de datos: MySQL/MariaDB alojada en Aiven (conexión con SSL)
- ☁️ Despliegue: Vercel (funciones serverless)

## ✨ Características

- Catálogo de **productos** con stock inicial.
- Catálogo de **conceptos** y **destinos**.
- Catálogo de **unidades de medida** con nombre y sigla.
- Interfaz con menú lateral (íconos Font Awesome) y tablas dinámicas.
- API REST genérica para listar y crear registros.
- Ruta de inicialización que crea automáticamente las tablas necesarias.

## 🧱 Estructura del proyecto

```
mi-proyecto-almacen/
├── api/
│   ├── db.js          # Pool de conexión a MySQL (Aiven)
│   └── index.js       # Aplicación Express y rutas /api
├── public/
│   ├── index.html     # Interfaz principal
│   ├── style.css      # Estilos
│   └── script.js      # Lógica del frontend (navegación y fetch)
├── package.json
├── vercel.json        # Rewrites de Vercel (API y archivos estáticos)
└── .gitignore
```

## ✅ Requisitos

- [Node.js](https://nodejs.org/) 18 o superior.
- Una base de datos MySQL accesible (el proyecto usa una instancia de [Aiven](https://aiven.io/)).
- (Opcional) [Vercel CLI](https://vercel.com/docs/cli) para ejecutar y desplegar el proyecto.

## 🚀 Instalación y configuración

1. Clona el repositorio:

   ```bash
   git clone https://github.com/cucugamer/mi-proyecto-almacen.git
   cd mi-proyecto-almacen
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Configura las variables de entorno. El archivo `api/db.js` lee la conexión desde el entorno:

   | Variable      | Descripción                              | Ejemplo              |
   | ------------- | ---------------------------------------- | -------------------- |
   | `DB_HOST`     | Host de la base de datos                 | `mysql-xxxx.aivencloud.com` |
   | `DB_USER`     | Usuario de la base de datos              | `avnadmin`           |
   | `DB_PASSWORD` | Contraseña del usuario                   | `********`           |
   | `DB_NAME`     | Nombre de la base de datos               | `defaultdb`          |
   | `DB_PORT`     | Puerto de la base de datos (opcional)    | `26446` (por defecto) |

   Ejemplo de `.env`:

   ```env
   DB_HOST=mysql-xxxx.aivencloud.com
   DB_USER=avnadmin
   DB_PASSWORD=tu_contraseña_segura
   DB_NAME=defaultdb
   DB_PORT=26446
   ```

   > ⚠️ **Importante:** `api/db.js` está listado en `.gitignore` pero sigue versionado en el repositorio. No subas credenciales reales al repositorio; agrega `.env` al `.gitignore` si usas un archivo local.

4. Crea las tablas (una sola vez). Con el servidor levantado, visita:

   ```
   GET /api/setup
   ```

   Deberías ver: `✅ ¡Tablas creadas con éxito en Aiven!`.

## ▶️ Ejecución local

El backend está escrito como una función serverless: `api/index.js` exporta la app de Express y **no** llama a `app.listen()`. Por eso `npm start` no levanta un servidor por sí solo.

La forma recomendada de ejecutarlo en local es con Vercel CLI, que además aplica los rewrites de `vercel.json` y sirve `public/`:

```bash
npm install -g vercel
vercel dev
```

También puedes ejecutar la app con `vercel dev` si ya tienes el proyecto vinculado (`vercel link`). Abre la URL que muestre la consola (normalmente `http://localhost:3000`).

> Alternativa: si quieres usar `npm start`, agrega al final de `api/index.js`:
>
> ```js
> const PORT = process.env.PORT || 3000;
> app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
> ```
>
> y expone `public/` como archivos estáticos (`app.use(express.static('public'))`).

## 🧭 Uso

- **Catálogos:** selecciona *Conceptos*, *Destinos*, *Productos* o *Unidades de Medida* en el menú lateral.
- **Agregar registro:** escribe el nombre en el campo de texto (y la sigla o el stock inicial según el catálogo) y pulsa **Agregar**. La tabla se recarga automáticamente.
- **Documentos:** las opciones *Entradas* y *Salidas* aparecen en el menú, pero aún no tienen tablas ni lógica implementadas (ver [Limitaciones](#-estado-y-limitaciones)).

## 🔌 API

Todas las rutas viven bajo `/api`. La API responde en JSON (excepto `/api/setup`, que responde texto plano).

| Método | Ruta           | Descripción                                                                  |
| ------ | -------------- | ---------------------------------------------------------------------------- |
| `GET`  | `/api/setup`   | Crea las tablas `unidades_medida`, `conceptos`, `destinos` y `productos` si no existen. |
| `GET`  | `/api/:tabla`  | Lista todos los registros de la tabla indicada.                              |
| `POST` | `/api/:tabla`  | Inserta un registro. Cuerpo JSON según la tabla (ver ejemplos).              |

**Tablas disponibles:** `conceptos`, `destinos`, `productos` y `unidades`. La ruta `unidades` se mapea internamente a la tabla `unidades_medida`.

### Ejemplos

```bash
# Listar productos
curl http://localhost:3000/api/productos

# Crear un producto (nombre y stock)
curl -X POST http://localhost:3000/api/productos \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Tornillos 1/4", "stock": 100}'

# Crear un concepto o destino (solo nombre)
curl -X POST http://localhost:3000/api/conceptos \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Material de oficina"}'

# Crear una unidad de medida (nombre y sigla)
curl -X POST http://localhost:3000/api/unidades \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Kilogramo", "sigla": "kg"}'
```

## 🗃️ Modelo de datos

| Tabla            | Columnas                                   | Descripción                        |
| ---------------- | ------------------------------------------ | ---------------------------------- |
| `productos`      | `id`, `nombre`, `stock` (por defecto `0`)  | Ítems del inventario.              |
| `conceptos`      | `id`, `nombre`                             | Conceptos/motivos de movimiento.   |
| `destinos`       | `id`, `nombre`                             | Destinos de los movimientos.       |
| `unidades_medida`| `id`, `nombre`, `sigla`                    | Unidades de medida de los productos. |

## ☁️ Despliegue en Vercel

1. Importa el repositorio en [Vercel](https://vercel.com/new).
2. En **Settings → Environment Variables**, configura `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` y, si aplica, `DB_PORT`.
3. Despliega. `vercel.json` ya define:
   - `/api/*` → `api/index.js` (función serverless)
   - `/*` → `public/$1` (frontend estático)
4. Tras el primer despliegue, visita `https://tu-proyecto.vercel.app/api/setup` para crear las tablas.

## 🚧 Estado y limitaciones

El proyecto está orientado a fines escolares y se encuentra en desarrollo. Puntos conocidos:

- **Entradas y Salidas:** aparecen en el menú, pero no hay tablas creadas ni rutas específicas para ellas; al seleccionarlas la petición falla y el error solo se muestra en la consola del navegador.
- **CRUD incompleto:** solo hay rutas para listar y crear; no existen `PUT`/`DELETE`.
- **Stock estático:** el stock se captura al crear el producto; todavía no se actualiza con movimientos de entrada/salida.
- **Seguridad:** no hay autenticación; `/api/setup` es público. El nombre de la tabla se toma del parámetro de la URL y se interpola en SQL, por lo que en producción conviene validarlo contra una lista blanca.
- **Nombres con HTML:** el frontend inserta los datos con `innerHTML`, sin escapar.
- **SSL:** la conexión usa `ssl: { rejectUnauthorized: false }`; es funcional pero poco estricto.
- `npm start` no inicia un servidor (ver [Ejecución local](#-ejecución-local)).

## 🗺️ Mejoras sugeridas

- [ ] Implementar el módulo de **entradas** y **salidas**, actualizando el stock.
- [ ] Completar el CRUD (editar y eliminar registros).
- [ ] Validar la lista blanca de tablas y escapar la salida en el frontend.
- [ ] Añadir autenticación (login de usuario).
- [ ] Mostrar errores de la API en la interfaz.
- [ ] Agregar `.env` al `.gitignore`.
- [ ] Añadir pruebas y una licencia.

## 👤 Autor

**cucugamer** — [GitHub](https://github.com/cucugamer)

## 📄 Licencia

Este proyecto no cuenta con una licencia definida. Si deseas compartirlo, agrega un archivo `LICENSE` con la licencia que prefieras (por ejemplo, MIT).
