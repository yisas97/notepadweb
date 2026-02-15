# Notes App - Aplicación Full-Stack de Notas

## Descripción

Aplicación completa de gestión de notas con autenticación JWT, frontend React y backend Node.js + Express + Prisma + SQLite.

## Características Principales

### Frontend
- ✅ **React 18** con Vite
- ✅ **UI moderna** con Tailwind CSS y shadcn/ui
- ✅ **Editor Markdown** con vista previa en tiempo real
- ✅ **Búsqueda y filtros** avanzados (por título, contenido, etiquetas)
- ✅ **Sistema de etiquetas** dinámico
- ✅ **Recordatorios** con notificaciones
- ✅ **Notas fijadas** (pin/unpin)
- ✅ **Vista grid/lista** intercambiable
- ✅ **Autenticación** con React Router
- ✅ **Estado global** con Zustand

### Backend
- ✅ **Node.js + Express** servidor REST API
- ✅ **Prisma ORM** con SQLite (fácil migración a PostgreSQL)
- ✅ **Autenticación JWT** con bcrypt
- ✅ **Validación de datos** con express-validator
- ✅ **Rate limiting** para prevenir brute force
- ✅ **Seguridad** con Helmet y CORS
- ✅ **Ownership** - usuarios solo ven sus notas
- ✅ **Error handling** centralizado

## Tecnologías

### Frontend
- React 18.3.1
- Vite 6.0.7
- Tailwind CSS 3.4.17
- Zustand (estado global)
- Axios (cliente HTTP)
- React Router DOM 7.1.3
- React Markdown + Remark GFM
- Lucide React (iconos)
- shadcn/ui (componentes)

### Backend
- Node.js + Express 4.18.2
- Prisma 5.8.0 (ORM)
- SQLite (base de datos)
- bcryptjs (hash de contraseñas)
- jsonwebtoken (JWT)
- helmet (seguridad)
- cors (CORS)
- express-validator (validación)
- express-rate-limit (rate limiting)

## Estructura del Proyecto

```
sass-prueba/
├── frontend/                   # Frontend React
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/          # Componentes de autenticación
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   ├── RegisterForm.jsx
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   ├── notes/         # Componentes de notas
│   │   │   ├── search/        # Búsqueda y filtros
│   │   │   └── ui/            # Componentes UI (shadcn)
│   │   ├── config/
│   │   │   └── axios.js       # Cliente HTTP con interceptors
│   │   ├── hooks/             # Custom hooks
│   │   ├── services/
│   │   │   └── notesApi.js    # Servicio API de notas
│   │   ├── store/
│   │   │   ├── authStore.js   # Estado de autenticación
│   │   │   └── notesStore.js  # Estado de notas
│   │   ├── utils/             # Utilidades
│   │   ├── App.jsx            # Componente principal
│   │   └── main.jsx           # Entry point
│   ├── .env                   # Variables de entorno frontend
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── backend/                    # Backend Node.js
│   ├── prisma/
│   │   ├── schema.prisma      # Schema de Prisma (User, Note)
│   │   └── migrations/        # Migraciones de DB
│   ├── src/
│   │   ├── config/            # Configuración
│   │   ├── controllers/       # Lógica de negocio
│   │   │   ├── authController.js
│   │   │   └── notesController.js
│   │   ├── middleware/        # Middlewares
│   │   │   ├── auth.js        # Verificación JWT
│   │   │   └── errorHandler.js
│   │   ├── routes/            # Rutas API
│   │   │   ├── authRoutes.js
│   │   │   └── notesRoutes.js
│   │   ├── utils/             # Utilidades
│   │   │   ├── generateToken.js
│   │   │   └── hashPassword.js
│   │   ├── validators/        # Validadores
│   │   │   ├── authValidator.js
│   │   │   └── noteValidator.js
│   │   └── server.js          # Entry point
│   ├── .env                   # Variables de entorno backend
│   └── package.json
│
├── .gitignore
└── README.md
```

## Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone <url-del-repo>
cd sass-prueba
```

### 2. Instalar dependencias del frontend
```bash
cd frontend
npm install
```

### 3. Configurar variables de entorno del frontend
Copiar `frontend/.env.example` a `frontend/.env`:
```bash
cd frontend
cp .env.example .env
```

Contenido de `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Instalar dependencias del backend
```bash
cd backend
npm install
```

### 5. Configurar variables de entorno del backend
Copiar `backend/.env.example` a `backend/.env`:
```bash
cd backend
cp .env.example .env
```

Contenido de `backend/.env`:
```env
PORT=5000
NODE_ENV=development
DATABASE_URL="file:./dev.db"
JWT_SECRET=tu-super-secreto-cambiar-en-produccion-2026
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

⚠️ **IMPORTANTE**: Cambiar `JWT_SECRET` en producción.

### 6. Ejecutar migraciones de Prisma
```bash
cd backend
npx prisma migrate dev
npx prisma generate
```

## Ejecución

### Desarrollo

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Servidor corriendo en: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Aplicación corriendo en: `http://localhost:5173`

### Producción

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## API Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Login de usuario
- `GET /api/auth/me` - Obtener usuario actual (requiere token)
- `POST /api/auth/logout` - Logout

### Notas (requieren autenticación)
- `GET /api/notes` - Obtener todas las notas del usuario
- `POST /api/notes` - Crear nueva nota
- `GET /api/notes/:id` - Obtener nota específica
- `PUT /api/notes/:id` - Actualizar nota
- `DELETE /api/notes/:id` - Eliminar nota

### Health Check
- `GET /health` - Verificar estado del servidor

## Seguridad Implementada

- ✅ **Contraseñas hasheadas** con bcrypt (salt rounds: 10)
- ✅ **JWT tokens** con expiración (7 días por defecto)
- ✅ **Rate limiting** en rutas de auth (5 intentos/15min)
- ✅ **CORS** restringido al origen del frontend
- ✅ **Helmet** para security headers
- ✅ **Validación de inputs** con express-validator
- ✅ **Ownership verification** - usuarios solo acceden a sus notas
- ✅ **Token en Authorization header** (no en URL)

## Flujo de Autenticación

1. Usuario se registra (`/register`) o inicia sesión (`/login`)
2. Backend valida credenciales y retorna JWT token
3. Token se guarda en `localStorage`
4. Axios interceptor agrega automáticamente el token a todas las requests
5. Backend verifica token en middleware `protect`
6. Si token válido, permite acceso; si no, retorna 401
7. Frontend interceptor de respuesta detecta 401 y redirige a login

## Base de Datos

### Modelos

**User:**
- id (UUID)
- email (único)
- password (hasheado)
- name (opcional)
- createdAt, updatedAt
- Relación: User -> Note[] (cascade delete)

**Note:**
- id (UUID)
- title
- content (texto markdown)
- tags (JSON array como string)
- reminder (JSON object como string)
- pinned (boolean)
- color (opcional)
- createdAt, updatedAt
- userId (foreign key)

### Migración a PostgreSQL

Para migrar de SQLite a PostgreSQL:

1. Actualizar `DATABASE_URL` en `backend/.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/notesdb"
```

2. Actualizar `backend/prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

3. Ejecutar migraciones:
```bash
cd backend
npx prisma migrate dev
```

## Scripts Disponibles

### Frontend
- `npm run dev` - Iniciar servidor de desarrollo
- `npm run build` - Build para producción
- `npm run preview` - Preview de build
- `npm run lint` - Ejecutar ESLint

### Backend
- `npm run dev` - Iniciar servidor con hot-reload
- `npm start` - Iniciar servidor en producción
- `npm run prisma:migrate` - Ejecutar migraciones
- `npm run prisma:generate` - Generar cliente Prisma
- `npm run prisma:studio` - Abrir Prisma Studio

## Mejoras Futuras

- [ ] Refresh tokens para mayor seguridad
- [ ] Reset de contraseña con email
- [ ] Verificación de email
- [ ] Paginación en GET /api/notes
- [ ] Exportar notas (PDF, Markdown)
- [ ] Compartir notas entre usuarios
- [ ] Websockets para colaboración en tiempo real
- [ ] Temas de color personalizados
- [ ] Modo offline con service workers
- [ ] Tests unitarios e integración

## Licencia

MIT

## Autor

Desarrollado con React, Node.js, Prisma y mucho ☕
