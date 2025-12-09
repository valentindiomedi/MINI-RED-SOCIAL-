# 🌐 Mini Red Social

Una aplicación web fullstack moderna que simula una red social, permitiendo a los usuarios registrarse, crear publicaciones, comentar y explorar el contenido de otros usuarios.

---

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Uso](#uso)
- [Endpoints del API](#endpoints-del-api)
- [Estructura de Base de Datos](#estructura-de-base-de-datos)
- [Componentes Principales](#componentes-principales)
- [Autenticación y Autorización](#autenticación-y-autorización)
- [Contribución](#contribución)
- [Licencia](#licencia)

---

## ✨ Características

### Backend
- ✅ Autenticación segura con JWT
- ✅ API REST con Express.js
- ✅ Base de datos SQLite con Sequelize ORM
- ✅ Validación de datos
- ✅ Control de acceso (middleware de autenticación)
- ✅ Manejo centralizado de errores

### Frontend
- ✅ Interfaz moderna con React 18
- ✅ Enrutamiento dinámico con React Router
- ✅ Gestión de estado con Context API
- ✅ Comunicación HTTP con Axios
- ✅ Diseño responsive
- ✅ Manejo de autenticación local
- ✅ Componentes reutilizables

### Funcionalidades Principales
- 🔐 Registro e inicio de sesión de usuarios
- 📝 Crear, leer, actualizar y eliminar publicaciones
- 💬 Sistema de comentarios en publicaciones
- 👥 Explorar usuarios y sus perfiles
- 🏠 Feed de inicio con publicaciones
- ⚠️ Validaciones y manejo de errores

---

## 🛠️ Tecnologías

### Backend
- **Node.js** - Entorno de ejecución JavaScript
- **Express.js** - Framework web
- **Sequelize** - ORM para bases de datos
- **SQLite3** - Base de datos
- **JWT (jsonwebtoken)** - Autenticación basada en tokens
- **bcryptjs** - Encriptación de contraseñas
- **CORS** - Control de acceso entre orígenes
- **Nodemon** - Recarga automática en desarrollo

### Frontend
- **React 18** - Biblioteca de UI
- **Vite** - Herramienta de construcción y desarrollo
- **React Router v6** - Enrutamiento
- **Axios** - Cliente HTTP
- **CSS3** - Estilos

---

## 📁 Estructura del Proyecto

```
dds2/
├── backend/
│   ├── src/
│   │   ├── app.js                 # Configuración de Express
│   │   ├── db.js                  # Conexión y configuración de BD
│   │   ├── server.js              # Punto de entrada del servidor
│   │   ├── middlewares/
│   │   │   ├── auth.js            # Middleware de autenticación JWT
│   │   │   ├── errorHandler.js    # Manejador de errores
│   │   │   └── requiereActivo.js  # Middleware para verificar usuarios activos
│   │   ├── models/
│   │   │   ├── Usuario.js         # Modelo de usuarios
│   │   │   ├── Publicacion.js     # Modelo de publicaciones
│   │   │   └── Comentario.js      # Modelo de comentarios
│   │   └── routes/
│   │       ├── auth.routes.js     # Rutas de autenticación
│   │       ├── usuarios.routes.js # Rutas de usuarios
│   │       ├── publicaciones.routes.js # Rutas de publicaciones
│   │       └── comentarios.routes.js   # Rutas de comentarios
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx                # Componente raíz
│   │   ├── main.jsx               # Punto de entrada
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Barra de navegación
│   │   │   ├── Alerta.jsx         # Componente de alertas
│   │   │   ├── Cargando.jsx       # Componente de carga
│   │   │   ├── ComentarioForm.jsx # Formulario de comentarios
│   │   │   ├── Comments.jsx       # Lista de comentarios
│   │   │   ├── PostItem.jsx       # Elemento de publicación
│   │   │   └── UsuarioCard.jsx    # Tarjeta de usuario
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Contexto de autenticación
│   │   ├── pages/
│   │   │   ├── Login.jsx          # Página de inicio de sesión
│   │   │   ├── Registro.jsx       # Página de registro
│   │   │   ├── Inicio.jsx         # Página de inicio
│   │   │   ├── Explorar.jsx       # Página de exploración
│   │   │   ├── Publicaciones.jsx  # Página de publicaciones
│   │   │   ├── PublicacionDetalle.jsx # Detalle de publicación
│   │   │   ├── Usuarios.jsx       # Página de usuarios
│   │   │   └── Error404.jsx       # Página de error
│   │   ├── routes/
│   │   │   └── AppRoutes.jsx      # Definición de rutas
│   │   ├── services/
│   │   │   └── api.js             # Cliente HTTP Axios
│   │   └── styles/
│   │       └── App.css            # Estilos globales
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
│
└── .gitignore
```

---

## 📋 Requisitos Previos

- **Node.js** (v16 o superior)
- **npm** (v8 o superior)
- **Git**

---

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/mini-red-social.git
cd dds2
```

### 2. Instalar dependencias del Backend

```bash
cd backend
npm install
```

### 3. Instalar dependencias del Frontend

```bash
cd ../frontend
npm install
```

---

## ⚙️ Configuración

### Backend

1. Crea un archivo `.env` en la carpeta `backend/`:

```env
# Puerto del servidor
PORT=4000

# Configuración de JWT
JWT_SECRET=tu_secreto_jwt_seguro_cambiar_en_produccion
JWT_EXPIRES_IN=7d

# Ambiente
NODE_ENV=development
```

2. (Opcional) Reinicializar la base de datos:

```bash
cd backend
npm run sync:force
```

### Frontend

1. Crea un archivo `.env` en la carpeta `frontend/`:

```env
VITE_API_URL=http://localhost:4000/api
```

---

## 📖 Uso

### Ejecutar en desarrollo

#### Terminal 1 - Backend:

```bash
cd backend
npm run dev
```

El servidor estará disponible en `http://localhost:4000/api`

#### Terminal 2 - Frontend:

```bash
cd frontend
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Compilar para producción

#### Backend:
```bash
cd backend
npm start
```

#### Frontend:
```bash
cd frontend
npm run build
```

---

## 📡 Endpoints del API

### Autenticación

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/auth/registro` | Registrar nuevo usuario |
| POST | `/api/auth/login` | Iniciar sesión |
| GET | `/api/auth/perfil` | Obtener perfil del usuario autenticado |

### Usuarios

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/usuarios` | Listar todos los usuarios |
| GET | `/api/usuarios/:id` | Obtener usuario por ID |
| PUT | `/api/usuarios/:id` | Actualizar usuario |
| DELETE | `/api/usuarios/:id` | Eliminar usuario |

### Publicaciones

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/publicaciones` | Listar todas las publicaciones |
| GET | `/api/publicaciones/:id` | Obtener publicación por ID |
| POST | `/api/publicaciones` | Crear nueva publicación |
| PUT | `/api/publicaciones/:id` | Actualizar publicación |
| DELETE | `/api/publicaciones/:id` | Eliminar publicación |

### Comentarios

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/comentarios` | Listar todos los comentarios |
| GET | `/api/comentarios/:id` | Obtener comentario por ID |
| POST | `/api/comentarios` | Crear nuevo comentario |
| PUT | `/api/comentarios/:id` | Actualizar comentario |
| DELETE | `/api/comentarios/:id` | Eliminar comentario |

---

## 🗄️ Estructura de Base de Datos

### Tabla: Usuario
```sql
- id (INTEGER, PK)
- nombre (STRING, NOT NULL)
- correo (STRING, NOT NULL, UNIQUE)
- password (STRING, NOT NULL)
- ciudad (STRING)
- activo (BOOLEAN, DEFAULT: true)
- createdAt (TIMESTAMP)
- updatedAt (TIMESTAMP)
```

### Tabla: Publicacion
```sql
- id (INTEGER, PK)
- titulo (STRING, NOT NULL)
- cuerpo (TEXT, NOT NULL)
- usuarioId (INTEGER, FK)
- createdAt (TIMESTAMP)
- updatedAt (TIMESTAMP)
```

### Tabla: Comentario
```sql
- id (INTEGER, PK)
- cuerpo (TEXT, NOT NULL)
- usuarioId (INTEGER, FK)
- publicacionId (INTEGER, FK)
- createdAt (TIMESTAMP)
- updatedAt (TIMESTAMP)
```

---

## 🔧 Componentes Principales

### Backend

#### **app.js**
Configura Express, middlewares, CORS y las rutas de la API.

#### **db.js**
Inicializa la conexión con Sequelize y SQLite.

#### **middlewares/auth.js**
Verifica y valida los JWT para proteger rutas.

#### **models/**
Define la estructura de las entidades (Usuario, Publicacion, Comentario) con Sequelize.

### Frontend

#### **AuthContext.jsx**
Gestiona el estado global de autenticación de la aplicación.

#### **components/**
- **Navbar.jsx** - Navegación principal con opciones de usuario
- **PostItem.jsx** - Componente para mostrar una publicación
- **Comments.jsx** - Lista de comentarios de una publicación
- **ComentarioForm.jsx** - Formulario para agregar comentarios
- **UsuarioCard.jsx** - Tarjeta con información del usuario

#### **pages/**
- **Login.jsx** - Formulario de inicio de sesión
- **Registro.jsx** - Formulario de registro
- **Inicio.jsx** - Feed principal
- **Explorar.jsx** - Exploración de contenido
- **Usuarios.jsx** - Listado de usuarios
- **PublicacionDetalle.jsx** - Vista detallada de una publicación

---

## 🔐 Autenticación y Autorización

La aplicación utiliza **JWT (JSON Web Tokens)** para autenticación:

1. El usuario se registra o inicia sesión
2. El servidor emite un JWT
3. El cliente almacena el token en `localStorage`
4. En cada petición, se incluye el token en el header `Authorization: Bearer <token>`
5. El middleware `autenticar` valida el token

Las contraseñas se encriptan con **bcryptjs** antes de guardarse en la base de datos.

---

## 🐛 Troubleshooting

### Error: "Puerto 4000 ya está en uso"
```bash
# Cambiar el puerto en el .env o ejecutar en otro puerto
PORT=5000 npm run dev
```

### Error: "ENOENT: no such file or directory"
Asegúrate de que el archivo `.env` existe en ambas carpetas.

### Error: "Cannot find module"
Ejecuta `npm install` nuevamente en la carpeta correspondiente:
```bash
npm install
```

### Base de datos corrupta
Reinicializa la base de datos:
```bash
npm run sync:force
```

---

## 📝 Licencia

Este proyecto está bajo la licencia **ISC**. Ver `LICENSE` para más detalles.

---

## 👤 Autor

Desarrollado como proyecto educativo de una mini red social.

---

## 🤝 Contribución

¡Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📞 Soporte

Si tienes preguntas o encuentras problemas, por favor abre un **Issue** en el repositorio.

---

## 🚀 Próximas Mejoras Sugeridas

- [ ] Agregar validación de emails
- [ ] Implementar búsqueda avanzada
- [ ] Agregar sistema de likes/reacciones
- [ ] Notificaciones en tiempo real (Socket.io)
- [ ] Subida de imágenes
- [ ] Temas oscuro/claro
- [ ] Tests unitarios e integración
- [ ] Documentación de API con Swagger
- [ ] Deployment en servidor (Heroku, AWS, etc.)

---

**⭐ Si te fue útil, no olvides dejar una estrella en el repositorio!**
