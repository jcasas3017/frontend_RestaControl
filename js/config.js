/* =====================================================
   RestaControl — Configuración global del frontend
   Único lugar donde se define la URL del backend.
   En local se usa localhost:8080; en cualquier otro dominio (GitHub Pages), Render.
   ===================================================== */

const LOCAL_API_URL = 'http://localhost:8080';
const CLOUD_API_URL = 'https://restacontrol-api.onrender.com'; // URL del backend en Render

const IS_LOCAL = ['localhost', '127.0.0.1', ''].includes(window.location.hostname);

window.APP_CONFIG = {
    API_BASE_URL: IS_LOCAL ? LOCAL_API_URL : CLOUD_API_URL,
    FOOTER_HTML: `
        <span>&copy; 2026 RestaControl &mdash; Sistema de Gesti&oacute;n de Restaurante</span>
        <span>Universidad Tecnol&oacute;gica del Per&uacute;</span>
    `
};