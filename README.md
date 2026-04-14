# &#127974; Acme Bank — Portal Transaccional

Aplicación web de autogestión bancaria desarrollada con **HTML, CSS y JavaScript vanilla** (sin frameworks ni dependencias externas). Persistencia de datos mediante `localStorage` y `sessionStorage`.

---

## &#128194; Estructura del proyecto

```
ProyectoAcmebank_JavaScript_GelvezSamuelHernandezLeonardo/
├── index.html              # Página de inicio de sesión
├── README.md
├── css/
│   ├── login.css           # Estilos compartidos (login, registro, recuperar)
│   ├── registro.css        # Estilos adicionales del formulario de registro
│   └── dashboard.css       # Estilos del dashboard y sus operaciones
├── html/
│   ├── dashboard.html      # Panel principal del usuario autenticado
│   ├── registro.html       # Formulario de creación de cuenta
│   └── recuperar.html      # Formulario de recuperación de contraseña
└── js/
    ├── storage.js          # Módulo de persistencia (localStorage / sessionStorage)
    ├── components.js       # Web Components: <bank-header>, <bank-footer>
    ├── login.js            # Lógica de autenticación
    ├── registro.js         # Lógica de registro de nuevos usuarios
    ├── recuperar.js        # Lógica de recuperación de contraseña
    └── dashboard.js        # Lógica del dashboard y todas las operaciones
```

---

## &#128640; Instalación y ejecución

El proyecto no requiere instalación de dependencias. Solo necesitas:

1. **Clonar o descomprimir** el repositorio.
2. **Abrir `index.html`** directamente en un navegador moderno (Chrome, Edge, Firefox, Safari).

> &#9888;&#65039; Para evitar restricciones de CORS en algunos navegadores, se recomienda servir el proyecto con un servidor local sencillo:
>
> ```bash
> # Con Python 3
> python -m http.server 5500
> # Luego abrir: http://localhost:5500
> ```
>
> También puedes usar la extensión **Live Server** de VS Code.

---

## &#10003; Funcionalidades completadas

| Módulo | Estado |
|---|---|
| Inicio de sesión con validación en tiempo real | &#9989; |
| Registro de cuenta bancaria con validación completa | &#9989; |
| Resumen de cuenta creada tras el registro | &#9989; |
| Recuperación de contraseña en dos pasos | &#9989; |
| Protección de ruta del dashboard (requiere sesión) | &#9989; |
| Dashboard con tarjeta de resumen de cuenta | &#9989; |
| Últimas 10 transacciones con opción de impresión | &#9989; |
| Consignación electrónica con actualización de saldo | &#9989; |
| Retiro de dinero con validación de saldo suficiente | &#9989; |
| Pago de servicios públicos (Energía, Agua, Gas, Internet) | &#9989; |
| Certificado bancario imprimible | &#9989; |
| Cierre de sesión | &#9989; |
| Diseño responsive (móvil, tablet, desktop) | &#9989; |
| Web Components (`<bank-header>`, `<bank-footer>`) | &#9989; |
| Async / Await en operaciones de formulario | &#9989; |
| Persistencia JSON en localStorage y sessionStorage | &#9989; |

---

## &#128274; Credenciales de prueba

Crea una cuenta desde el formulario de registro. No hay usuarios precargados; todos los datos se almacenan en el navegador.

---

## &#128736;&#65039; Tecnologías utilizadas

- HTML5 semántico
- CSS3 (Grid, Flexbox, responsive con media queries)
- JavaScript ES6+ (módulos lógicos, async/await, Web Components)
- Google Fonts: *Playfair Display* + *DM Sans*
- `localStorage` y `sessionStorage` para persistencia

---

## &#128065;&#65039; Paleta de colores

| Color | Uso |
|---|---|
| `#010101` | Fondo header, botones primarios, texto principal |
| `#676767` | Texto secundario, bordes, etiquetas |
| `#F9F9F9` | Fondo de tarjetas y formularios |
| `#EDE8E4` | Fondo general de la aplicación |

