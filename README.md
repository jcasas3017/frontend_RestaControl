# RestaControl – Frontend

Interfaz web del sistema de gestión de restaurantes **RestaControl** (curso Herramientas de Desarrollo, UTP).
Es una aplicación estática (HTML5, CSS3 y JavaScript) que consume el API REST del backend con `fetch`.

- Backend: [backend_RestaControl](https://github.com/jcasas3017/backend_RestaControl) (Java 17, Spring Boot, Spring Security, PostgreSQL)

## Requisitos

- Un navegador moderno.
- El backend en ejecución (ver su README).
- Un servidor estático para abrir las páginas, por ejemplo la extensión **Live Server** de VS Code (puerto 5500) o `npx serve`.

## Ejecución local

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/jcasas3017/frontend_RestaControl.git
   cd frontend_RestaControl
   ```

2. Levantar el backend en el puerto `8080` (el valor por defecto; ver su README).

3. Abrir `index.html` con Live Server (por ejemplo `http://localhost:5500/index.html`) e iniciar sesión.
   El backend acepta peticiones desde cualquier `http://localhost:*` (CORS).

## Ejecución con Docker (Nginx)

```bash
docker build -t restacontrol-frontend .
docker run --rm -p 5500:80 restacontrol-frontend
```

Abrir `http://localhost:5500`.

## Configuración

La URL del backend está en un único lugar: [`js/config.js`](js/config.js). Se elige según el dominio desde el que se abre la aplicación:

| Entorno | URL del API |
|---|---|
| `localhost` / `127.0.0.1` | `LOCAL_API_URL` (`http://localhost:8080`) |
| Cualquier otro (GitHub Pages) | `CLOUD_API_URL` (Render) |

Todas las páginas deben cargar `config.js` antes que `auth.js`.

## Estructura

```
index.html            Inicio de sesión
css/                  Estilos (styles.css, login.css)
js/                   Lógica de cada pantalla (clientes.js, usuarios.js, dashboard.js, ...)
  config.js           URL del API y texto del pie de página
  auth.js             Sesión, login y logout
  layout.js           Menú lateral, permisos por rol y barra superior
pages/                Pantallas HTML
  partials/sidebar.html   Menú lateral compartido
```

## Pantallas y roles

| Pantalla | Roles con acceso |
|---|---|
| Dashboard | Todos los usuarios autenticados |
| Categorías, Platos, Productos, Usuarios | Administrador |
| Clientes, Mesas, Reservas, Reporte de reservas | Administrador, Recepción |
| Lista de mesas, Atenciones, Pedidos, Pedidos por mesa | Administrador, Mozo |
| Detalle de pedidos | Administrador, Mozo, Cocinero |
| Cocina | Administrador, Cocinero |
| Reporte de ventas, Caja | Administrador, Cajero |

Los permisos del menú están en `PAGE_PERMISSIONS` (`js/layout.js`) y reflejan las reglas de `SecurityConfig` del backend. El backend es quien finalmente autoriza cada petición.

## Notas

- `atenciones.html` y `pedidos.html` son aún maquetas estáticas sin conexión al API.
- Los scripts SQL y el diagrama ER se encuentran en el backend (`database/legacy` y `docs`).

## Flujo de trabajo

Cada requerimiento (`REQ-XX`) se desarrolla en una rama `N-req-XX-nombre`, con commits `tipo(REQ-XX): descripción` y se integra mediante Pull Request.
