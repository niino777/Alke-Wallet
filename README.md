# Alke Wallet

![Estado](https://img.shields.io/badge/Estado-Finalizado-success)
![Versión](https://img.shields.io/badge/Versi%C3%B3n-1.0-blue)

Proyecto Front-end correspondiente al Módulo 2 de Bootcamp Front end.

Alke Wallet es la maqueta funcional de una billetera digital, diseñada para ofrecer a los usuarios una interfaz segura, moderna y fácil de utilizar para la administración de sus activos financieros.

Alojado en https://github.com/niino777/Alke-Wallet  

## Demostración en Vivo
Prueba la funcionalidad del proyecto aquí:
**[Ver Alke Wallet en GitHub Pages](https://niino777.github.io/Alke-Wallet/)**

 Dato mock de credenciales de prueba en login:
   * Correo: usuario@alkewallet.com`
   * Contraseña: `alke1234`

### Características Principales
El proyecto simula el flujo completo de un usuario dentro de una aplicación financiera:
* **Inicio de Sesión:** Validación de credenciales (correo y contraseña) con feedback visual de Bootstrap. `index.html` es la puerta de entrada del sitio (contiene la pantalla de login; no hay una pantalla separada que redirija a otra).
* **Crear Cuenta:** Modal animado (nombre, alias, correo, contraseña y confirmación) que simula el registro sin backend real; al confirmar, vuelve al login con un mensaje de verificación por correo.
* **Dashboard:** Saludo personalizado, saldo disponible actualizado en tiempo real, accesos rápidos a las operaciones, un resumen de gastos por categoría y un adelanto de "Pago QR" para una próxima versión.
* **Depósitos:** Ingreso de fondos con actualización automática del saldo general y registro del movimiento.
* **Transferencias:** Envío de dinero con autocompletado para buscar contactos y un modal interactivo (nombre + alias) para guardar contactos nuevos, reemplazando el uso de `prompt()`.
* **Historial de Movimientos:** Registro dinámico y persistente de todas las transacciones (depósitos y envíos), con ícono, fecha, hora y monto en formato positivo/verde o negativo/rojo.

#### Tecnologías Utilizadas
* **HTML5:** Estructura semántica de las vistas.
* **CSS3:** Estilos personalizados sobre variables propias (paleta "Neomint & Luxury", que transmite una sensación de sofisticación moderna, frescura, bienestar y tecnología, alejada de la opulencia tradicional), diseño fluido pensado en el principio mobile-first.
* **JavaScript (ES6):** Lógica de validaciones, manipulación de `localStorage` para persistencia del saldo y el historial de transacciones, y cálculos matemáticos de saldo.
* **Bootstrap 5:** Sistema de grillas responsivo, formularios con validación, y componentes Modales.
* **Bootstrap Icons:** Iconografía consistente en navegación, acciones rápidas y movimientos fluídos y sutiles.
* **jQuery:** Animaciones de entrada (`fadeIn`/`animate`), autocompletado de contactos y micro-interacciones (tarjetas de acción, gráfico de gastos) para dar sensación de modernidad.

##### Arquitectura del Proyecto
El código está estructurado bajo principios de modularidad y DRY (Don't Repeat Yourself) para evitar la duplicación de código, separando la lógica y los estilos específicos de cada vista para facilitar su escalabilidad:

alke-wallet/
├── css/
│   ├── theme.css           # Estilos compartidos (navbar, botones, cards, inputs, tipografía)
│   ├── login.css
│   ├── menu.css            # Estilos específicos del dashboard
│   ├── deposit.css
│   ├── sendmoney.css
│   └── transactions.css
├── js/
│   ├── wallet-storage.js   # Funciones compartidas: saldo e historial de transacciones (localStorage)
│   ├── login.js
│   ├── menu-animations.js
│   ├── deposit.js
│   ├── deposit-animation.js
│   ├── sendmoney.js
│   ├── sendmoney-search.js
│   └── transactions.js
├── img/
│   ├── logo.png
│   └── logo-navbar.png
├── index.html                # Puerta de entrada del sitio (login)
├── menu.html                 # Dashboard
├── deposit.html
├── sendmoney.html
├── transactions.html
└── README.md
```

### Componentes propios (identidad visual)
Además de la grilla de Bootstrap, el proyecto define su propia familia de componentes para mantener consistencia visual en todas las pantallas:
* `wallet-btn` / `wallet-btn--primary` / `wallet-btn--secondary` — botones.
* `wallet-card` — tarjetas (saldo, ingresos, gastos, acciones rápidas).
* `wallet-input` — campos de formulario.
* `wallet-nav` — barra de navegación superior.

3. Dato mock de credenciales de prueba en login:
   * Correo: `usuario@alkewallet.com`
   * Contraseña: `alke1234`

4. Ideas para próximas entregas
   * Optimizar estilos, transiciones, mensajes de retroalimentación, incorporar un modo oscuro
   * Adaptar la interfaz a pantallas de escritorio, con el objetivo de ofrecer una navegación más intuitiva, consistente y accesible.
   * En cuanto a funcionalidades financieras, se consideran nuevas herramientas como pago de servicios, cuentas de ahorro, metas de ahorro, presupuestos con alertas, pagos mediante códigos QR e historial con filtros y exportación, buscando entregar una experiencia más completa y cercana a una billetera digital real.
   * Finalmente, en aspectos de seguridad y gestión de cuentas, se 
Respecto a **seguridad y gestión de cuentas**, se plantea añadir recuperación de contraseña, registro con correo electrónico, autenticación de dos factores (segunda contraseña, o codigo de validación en correo electrónico) y un perfil editable, fortaleciendo la protección de la información y la administración de la cuenta."# Alka-Wallet" 
