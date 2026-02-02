# Login App - Aplicación de Autenticación con JWT

Aplicación frontend de autenticación profesional desarrollada en React + TypeScript con arquitectura SOLID, testing completo y visualización de tokens JWT.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.2-61dafb)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2-646cff)](https://vitejs.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-4.0-green)](https://vitest.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)

## 🚀 Características

### Funcionalidades de Usuario
- ✅ **Login**: Formulario de inicio de sesión con usuario y contraseña
- ✅ **Register**: Formulario de registro con validación completa
  - Nombre y Apellido
  - Email
  - Contraseña (con opción de mostrar/ocultar)
  - Confirmar contraseña
  - Fecha de nacimiento
- ✅ **View Token**: Visualización de tokens JWT
  - Token codificado con opción de copiar
  - Token decodificado (Header, Payload, Signature)
  - Validación de expiración
- ✅ **Multiidioma**: Español / Inglés con persistencia
- ✅ **Modo Oscuro/Claro**: Tema dinámico con persistencia
- ✅ **Diseño Responsive**: Funciona en móviles, tablets y desktop
- ✅ **UI/UX Moderna**: Interfaz limpia basada en Portfolio Web

### Características Técnicas
- ✅ **Arquitectura SOLID**: Servicios desacoplados y testeables
- ✅ **Testing Completo**: Tests unitarios y de integración
- ✅ **TypeScript Estricto**: Type safety completo
- ✅ **Custom Hooks**: Reutilización de lógica
- ✅ **Componentes Reutilizables**: DRY principles
- ✅ **Error Handling**: Manejo robusto de errores
- ✅ **Loading States**: Feedback visual en operaciones asíncronas
- ✅ **API Ready**: Preparado para conectarse a backend .NET

## 🛠️ Stack Tecnológico

### Frontend
- **React 19.2** + **TypeScript 5.9**
- **Vite 7.2** - Build tool ultrarrápido
- **Tailwind CSS 3.4** - Utility-first CSS
- **Lucide React** - Iconos modernos

### Librerías
- **React Router DOM 7.13** - Routing
- **JWT Decode 4.0** - Decodificación de tokens

### Testing
- **Vitest 4.0** - Test runner
- **React Testing Library 16.3** - Component testing
- **@testing-library/user-event** - User interactions
- **@testing-library/jest-dom** - DOM matchers
- **jsdom** - DOM environment

### Desarrollo
- **ESLint** - Linting
- **TypeScript ESLint** - TypeScript linting
- **PostCSS** + **Autoprefixer** - CSS processing

## 📬 Instalación y Uso

```bash
# Clonar el repositorio
git clone <repository-url>
cd LoginApp

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Ejecutar tests
npm test              # Modo watch
npm run test:run      # Una vez
npm run test:ui       # UI interactiva
npm run test:coverage # Con cobertura

# Linting
npm run lint

# Compilar para producción
npm run build

# Vista previa de producción
npm run preview
```

## 🎨 Arquitectura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Header.tsx       # Header con navegación
│   └── PasswordInput.tsx # Input de contraseña reutilizable
├── contexts/            # Context API
│   ├── ThemeContext.tsx     # Manejo del tema
│   └── LanguageContext.tsx  # Manejo de idiomas
├── services/            # Servicios de negocio (SOLID)
│   ├── auth.service.ts      # Autenticación
│   ├── token.service.ts     # Gestión de tokens
│   ├── http-client.service.ts # Cliente HTTP
│   └── index.ts             # Exports centralizados
├── types/               # TypeScript types
│   └── auth.types.ts        # Tipos de autenticación
├── config/              # Configuración
│   └── api.config.ts        # Config de API
├── hooks/               # Custom React hooks
│   └── useForm.ts           # Hook para formularios
├── locales/             # Traducciones
│   ├── es.json              # Español
│   └── en.json              # Inglés
├── pages/               # Páginas
│   ├── Auth.tsx             # Container con tabs
│   ├── Login.tsx            # Login form
│   ├── Register.tsx         # Register form
│   └── ViewToken.tsx        # Token viewer
├── tests/               # Tests
│   ├── setup.ts             # Configuración global
│   ├── utils/               # Utilidades de testing
│   ├── unit/                # Tests unitarios
│   └── integration/         # Tests de integración
├── App.tsx              # Componente principal
├── main.tsx             # Punto de entrada
└── index.css            # Estilos globales
```


## 📐 Arquitectura de Servicios (SOLID)

La aplicación sigue principios SOLID con servicios desacoplados y testeables.

### HttpClient Service
**Responsabilidad**: Manejo de peticiones HTTP

**Características**:
- Timeout configurable (10s)
- Manejo centralizado de errores
- Métodos: GET, POST, PUT, DELETE
- Singleton pattern

```typescript
import { httpClient } from '@/services';
const response = await httpClient.post('/endpoint', data);
```

### Token Service
**Responsabilidad**: Gestión de tokens JWT

**Métodos**:
- `saveToken(token)` - Guarda en localStorage
- `getToken()` - Obtiene token
- `removeToken()` - Elimina token
- `decodeToken()` - Decodifica JWT
- `isTokenExpired()` - Verifica expiración
- `isAuthenticated()` - Valida autenticación

### Auth Service
**Responsabilidad**: Lógica de autenticación

**Métodos**:
- `login(credentials)` - Inicio de sesión
- `register(userData)` - Registro
- `logout()` - Cierre de sesión
- `getCurrentUser()` - Usuario actual
- `verifyToken()` - Verificación con backend

### Custom Hooks

**useForm**: Manejo de formularios
```typescript
const { values, handleChange, resetForm } = useForm({
  username: '',
  password: '',
});
```

### Componentes Reutilizables

**PasswordInput**: Input de contraseña con show/hide
```tsx
<PasswordInput
  id="password"
  name="password"
  value={values.password}
  onChange={handleChange}
  label="Contraseña"
  required
/>
```

## 🎯 Funcionalidades

### Login
- Input de usuario y contraseña
- Botón para mostrar/ocultar contraseña
- Validación de campos requeridos
- Genera y guarda token JWT simulado en localStorage

### Register
- Validación de todos los campos
- Verificación de coincidencia de contraseñas
- Input de fecha de nacimiento con selector de calendario
- Mostrar/ocultar contraseña en ambos campos
- Mensajes de error personalizados

### Ver Token
- **Columna izquierda**: Token JWT codificado con botón de copiar
- **Columna derecha**: Token decodificado mostrando:
  - Header (azul)
  - Payload (morado)
  - Signature (verde)
- Sección adicional con información detallada del token
- Mensaje si no hay token disponible

### Tema y Idioma
- Toggle entre modo claro y oscuro
- Toggle entre español e inglés
- Persistencia en localStorage
- Transiciones suaves

## ⚙️ Configuración

### Variables de Entorno
Crea un archivo `.env` basado en `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Endpoints de API
Configura los endpoints en `src/config/api.config.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  ENDPOINTS: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    VERIFY_TOKEN: '/auth/verify',
  },
  TIMEOUT: 10000,
};
```

### Personalizar Estilos
Edita las clases de Tailwind en `src/index.css`:

```css
.text-main {
  @apply text-gray-700 dark:text-gray-300;
}

.bg-background {
  @apply bg-gray-100 dark:bg-[#17202A];
}
```

### Agregar Traducciones
Edita los archivos en `src/locales/`:
- `es.json` - Traducciones en español
- `en.json` - Traducciones en inglés

## 🔗 Integración con Backend

La aplicación ya incluye servicios listos para conectarse a tu API:

### 1. Configurar URL de API

Crea un archivo `.env`:
```env
VITE_API_BASE_URL=https://tu-api.com/api
```

### 2. Los Servicios Ya Están Implementados

No necesitas modificar los componentes. Los servicios ya manejan:

```typescript
// authService ya está implementado
import { authService } from '@/services';

// Login
const response = await authService.login({ username, password });
if (response.success) {
  // Token guardado automáticamente
}

// Register
const response = await authService.register(userData);

// Logout
authService.logout();

// Verificar autenticación
const isAuth = authService.isAuthenticated();
```

### 3. Contrato de API Esperado

**POST /auth/login**
```json
// Request
{
  "username": "string",
  "password": "string"
}

// Response
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Login successful"
}
```

**POST /auth/register**
```json
// Request
{
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "password": "string",
  "confirmPassword": "string",
  "birthDate": "2000-01-01"
}

// Response
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Registration successful"
}
```


## 📱 Responsive

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**:
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px

## 🎨 Capturas

La aplicación incluye:
- Animaciones suaves en transiciones
- Efectos hover en botones y tarjetas
- Iconos intuitivos de Lucide React
- Sombras y bordes sutiles
- Focus states accesibles

## 🧪 Testing

La aplicación incluye tests completos:

### Ejecutar Tests

```bash
# Modo watch (recomendado para desarrollo)
npm test

# Una sola vez (CI/CD)
npm run test:run

# Con UI interactiva
npm run test:ui

# Con reporte de cobertura
npm run test:coverage
```

### Cobertura de Tests

- **Tests Unitarios**: 37 tests
  - TokenService (18 tests)
  - AuthService (13 tests)
  - useForm Hook (6 tests)

- **Tests de Integración**: 6 tests
  - Login Component (6 tests)

Ver [TESTING.md](./TESTING.md) para documentación completa de testing.

## 📋 Documentación Adicional

- **[TESTING.md](./TESTING.md)** - Guía completa de testing con ejemplos
- **[.env.example](./.env.example)** - Variables de entorno necesarias

## 📝 Notas

- Arquitectura SOLID con servicios desacoplados
- Tests unitarios y de integración completos
- TypeScript estricto para type safety
- Preparado para conectarse a backend .NET
- Tema e idioma persistidos en localStorage

## 🚀 Despliegue

### Build de Producción

```bash
# Compilar para producción
npm run build

# Los archivos estarán en dist/
```

### Plataformas Soportadas

- **Vercel** - Deploy instantáneo con Git
- **Netlify** - Continuous deployment
- **GitHub Pages** - Hosting gratuito
- **Cualquier servidor estático**

### CI/CD

Ejemplo de GitHub Actions:

```yaml
name: CI
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run test:run
      - run: npm run build
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

Asegúrate de que los tests pasen: `npm run test:run`

## 💬 Soporte

Si tienes preguntas o problemas:

- Revisa la [guía de testing](./TESTING.md)
- Abre un issue en GitHub

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y comercial.

---

**Hecho con** ❤️ **usando React, TypeScript y buenas prácticas de desarrollo**
