# Challenge — tareas (demo)

Pequeña API + frontend estático para listar y agregar tareas.

Cómo ejecutar (macOS / Linux / Windows WSL):

1. Instalar dependencias

   npm install

2. Levantar en modo desarrollo (con recarga automática):

   npm run dev

   o en producción:

   npm start

3. Abrir en el navegador:

   http://localhost:3000

Qué arreglé:
- Servir la carpeta `frontend` desde `index.js` (ahora puedes abrir `/`)
- Validación del `POST /add-tarea` que aceptaba `completed: false`
- Añadido `package.json`, `styles.css`, `.gitignore` y scripts de arranque

Pruebas rápidas:
- Botón "get tarea" en la página principal lista las tareas
- API: GET /tarea  — devuelve JSON
- API: POST /add-tarea — body JSON { title, description, completed? }

Si quieres, puedo abrir una terminal y dejar el servidor corriendo por ti. Solicítalo y lo enciendo. ✨# frontbackdeploy
