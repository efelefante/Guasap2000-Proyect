# WhatsApp Web (Estilo Y2K) — Proyecto React

Aplicación web inspirada en WhatsApp con estética retro de principios de los años 2000, desarrollada con React y React Router.

## Descripción del desafío
Se construyó una interfaz de mensajería con lista de contactos (Señor Lenteja, Walter White, Goku y Señor Barriga), vista de conversación dinámica, envío de mensajes en tiempo real sobre el estado de la aplicación y diseño adaptable desde `320px` hasta `2000px` con foco en contraste accesible.

## Librerías y herramientas utilizadas
- **React** (componentes, `useState`, `useContext` y Context API)
- **React Router** (`Routes`, `Route`, `Link` y parámetros de ruta)
- **Vite** (entorno de desarrollo y build)
- **CSS puro** (variables CSS, flexbox, media queries y estilos accesibles)

## Dificultades presentadas y resolución
- **Alcance de variable en `ContactList.jsx`:** al ubicar lógica de `ultimo_mensaje` fuera del bucle `for`, se producía un `ReferenceError: contact is not defined`. Se movió dentro del recorrido de cada contacto con validación segura para listas de mensajes vacías.
- **Error de compilación en `HomeScreen.jsx`:** al actualizar el componente quedó duplicada la declaración `export default function HomeScreen()`, lo que provocaba un error de transformación en Vite y bloqueo de carga del módulo. Se dejó una única exportación por defecto y el servidor volvió a compilar correctamente.
- **Rutas en despliegue:** se incorporó `vercel.json` con reescritura hacia `index.html` para evitar errores 404 al recargar rutas de React Router en producción.