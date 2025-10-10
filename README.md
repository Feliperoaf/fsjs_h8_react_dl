# Hito 7 🍕

- 🧭 Hito 7 - Ruteo separado: `src/Routes/AppRoutes.jsx` y guards en `src/Routes/Guards.jsx`.
- 👤 Context de usuario: `src/store/UserContext.jsx` con `userLog` iniciando en `null` y pasando a objeto en login.
- 📝 Context de formulario login: `src/store/FormDataContext.jsx` mantiene `email/password` y “promociona” datos
  al `UserContext` en el submit.
- 🔐 Navbar con estado real de sesión: deja de usar `token = true` hardcodeado y se conecta a `UserContext`.
- 🔒 Perfil protegido: `Profile` movido a `src/pages/Profile.jsx` y accesible sólo con sesión.
- 🗂️ Estructura más modular: rutas fuera de `App.jsx`; `NotFound` en `src/pages/NotFound.jsx`.

## Stack 🧰

- React + Vite
- React Router v6
- Context API (API, Carrito, FormData, Usuario)
- TailwindCSS

## Instalación ⚙️

- `npm install`
- Desarrollo: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`

## Estructura Clave 🧱

- `src/App.jsx`: monta providers y router.
- `src/Routes/AppRoutes.jsx`: define rutas.
- `src/Routes/Guards.jsx`: `ProtectedRoute` y `PublicOnlyRoute`.
- `src/store/UserContext.jsx`: `{ userLog, setUserLog }`.
- `src/store/FormDataContext.jsx`: `{ formData, setFormData }`.
- `src/pages/Login.jsx`: valida y en submit hace `setUserLog({ email })` sin recargar ni persistir.
- `src/pages/Profile.jsx`: obtiene datos del usuario random y permite logout con `setUserLog(null)`.
- `src/componentes/Navbar.jsx`: UI condicional en base a `userLog`.

## Flujo de Autenticación (sin storage) 🔄

- Estado inicial: `userLog = null`.
- Login:
  - El usuario completa `email/password` (en `FormContext`).
  - En `handleSubmit` de `Login.jsx`, si no hay errores:
    - `setUserLog({ email: formData.email })` → sesión “true” (objeto).
    - (Opcional) limpiar `formData`.
    - Redirige a `/profile`.
- Logout:
  - En Navbar o Profile: `setUserLog(null)`.
  - Las rutas protegidas vuelven a bloquear acceso.

## Rutas 🗺️

- Públicas: `/`, `/login`, `/register`, `/pizza/:id`, `/cart`.
- Protegida: `/profile` (via `ProtectedRoute`).
