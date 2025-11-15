# Laravel 12 + React Project Management Application

Una aplicación moderna de gestión de proyectos construida con **Laravel 12** en el backend y **React** con **TypeScript** en el frontend. La aplicación incluye autenticación robusta, gestión de roles, autenticación de dos factores y un panel de administración completo.

## 🚀 Características Principales

- ✅ **Autenticación Segura**: Sistema de login/registro con verificación de email
- ✅ **Autenticación de Dos Factores (2FA)**: Protección adicional de cuentas
- ✅ **Sistema de Roles**: Control de acceso basado en roles (Admin, Moderador, Usuario)
- ✅ **Gestión de Proyectos**: Crear, editar, ver y eliminar proyectos
- ✅ **Panel de Administración**: Gestión de usuarios y asignación de roles
- ✅ **Tema Oscuro/Claro**: Interfaz adaptable con temas personalizados
- ✅ **Componentes UI Modernos**: Interfaz elegante con componentes reutilizables
- ✅ **API REST**: Backend completamente documentado con endpoints API

## 🛠️ Stack Tecnológico

### Backend
- **Laravel 12**: Framework PHP moderno
- **PHP 8.2+**: Lenguaje de programación
- **MySQL**: Base de datos
- **Sanctum**: Autenticación basada en tokens
- **Fortify**: Autenticación y seguridad

### Frontend
- **React 18**: Librería de UI
- **TypeScript**: Tipado estático
- **Vite**: Build tool rápido
- **Inertia.js**: Conexión seamless entre Laravel y React
- **Tailwind CSS**: Framework CSS utilitario
- **shadcn/ui**: Componentes UI de alta calidad

### Herramientas de Desarrollo
- **Pest PHP**: Testing framework para PHP
- **ESLint**: Linter para JavaScript/TypeScript
- **Prettier**: Formateador de código

## 📋 Requisitos Previos

- PHP 8.2 o superior
- Composer
- Node.js 18+ y npm
- MySQL 8.0 o superior
- XAMPP (opcional, para desarrollo local)

## 🔧 Instalación

### 1. Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/laravel12-react.git
cd laravel12-react
```

### 2. Instalar Dependencias de PHP

```bash
composer install
```

### 3. Configurar Variables de Entorno

```bash
cp .env.example .env
php artisan key:generate
```

Edita el archivo `.env` con tus configuraciones:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel12_react
DB_USERNAME=root
DB_PASSWORD=
```

### 4. Crear la Base de Datos

```bash
# Ejecutar migraciones
php artisan migrate

# Ejecutar seeders (opcional)
php artisan db:seed
```

### 5. Instalar Dependencias de Node.js

```bash
npm install
```

### 6. Compilar Assets

```bash
# Desarrollo
npm run dev

# Producción
npm run build
```

### 7. Iniciar el Servidor

```bash
# En una terminal
php artisan serve

# En otra terminal
npm run dev
```

La aplicación estará disponible en `http://localhost:8000`

## 📝 Estructura del Proyecto

```
laravel12-react/
├── app/
│   ├── Http/
│   │   ├── Controllers/      # Controladores de la aplicación
│   │   ├── Middleware/       # Middlewares (CheckRole, CheckSuspended, etc)
│   │   └── Requests/         # Form Requests validados
│   ├── Models/               # Modelos Eloquent (User, Project, Role)
│   └── Providers/            # Service Providers
├── config/                   # Archivos de configuración
├── database/
│   ├── migrations/           # Migraciones de BD
│   ├── seeders/              # Seeders
│   └── factories/            # Factories para testing
├── resources/
│   ├── css/                  # Estilos globales y componentes
│   ├── js/
│   │   ├── components/       # Componentes React reutilizables
│   │   ├── pages/            # Páginas de la aplicación
│   │   ├── layouts/          # Layouts (Auth, App, Settings)
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utilidades (API client, helpers)
│   │   └── types/            # Definiciones TypeScript
│   └── views/                # Blade templates
├── routes/
│   ├── api.php               # Rutas de API
│   ├── web.php               # Rutas web
│   ├── auth.php              # Rutas de autenticación
│   └── settings.php          # Rutas de configuración
├── tests/                    # Tests automatizados
├── public/                   # Archivos públicos
├── storage/                  # Almacenamiento de archivos
└── bootstrap/                # Bootstrap de la aplicación
```

## 🔐 Autenticación y Seguridad

### Sistema de Roles

La aplicación implementa un sistema de roles flexible:

- **Admin**: Acceso total a todas las funciones
- **Moderator**: Gestión limitada de proyectos
- **User**: Acceso básico a funciones de usuario

### Autenticación de Dos Factores (2FA)

Los usuarios pueden activar 2FA en su perfil. Disponible con autenticadores como:
- Google Authenticator
- Authy
- Microsoft Authenticator

### Usuarios Suspendidos

Los administradores pueden suspender usuarios, impidiendo su acceso a la aplicación.

## 📚 Endpoints API Principales

### Autenticación
- `POST /api/login` - Login de usuario
- `POST /api/register` - Registro de usuario
- `POST /api/logout` - Logout

### Proyectos
- `GET /api/projects` - Listar proyectos
- `POST /api/projects` - Crear proyecto
- `GET /api/projects/{id}` - Ver proyecto
- `PUT /api/projects/{id}` - Actualizar proyecto
- `DELETE /api/projects/{id}` - Eliminar proyecto

### Usuarios (Admin)
- `GET /api/admin/users` - Listar usuarios
- `PUT /api/admin/users/{id}/role` - Asignar rol a usuario

## 🧪 Testing

Ejecutar los tests:

```bash
# Todos los tests
php artisan test

# Tests específicos
php artisan test tests/Feature/Auth/AuthenticationTest.php

# Con cobertura de código
php artisan test --coverage
```

## 🎨 Personalización

### Temas

La aplicación soporta temas personalizados. Edita los estilos en:
- `resources/css/` - Archivos de tema
- `resources/js/components/appearance-tabs.tsx` - Selector de tema

### Componentes UI

Los componentes de UI se encuentran en:
- `resources/js/components/ui/` - Componentes shadcn/ui
- `resources/js/components/` - Componentes custom de la aplicación

## 🚀 Despliegue

### Preparar para Producción

```bash
# Compilar assets
npm run build

# Optimizar para producción
php artisan optimize
php artisan config:cache
php artisan route:cache
```

### En Hosting

1. Sube los archivos al servidor
2. Configura las variables de entorno
3. Ejecuta migraciones: `php artisan migrate --force`
4. Asegura permisos en `storage/` y `bootstrap/cache/`

## 📖 Documentación Adicional

- [Laravel Documentation](https://laravel.com/docs)
- [React Documentation](https://react.dev)
- [Inertia.js Documentation](https://inertiajs.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)

## 👤 Autor

**Lucio Magdiel Baca Sapa**
- Email: 74097146@iesdivinojesus.edu.pe

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver archivo `LICENSE` para más detalles.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Para reportar bugs o solicitar features, abre un issue en el repositorio.

---

⭐ Si te fue útil, no olvides dar una estrella al repositorio.
