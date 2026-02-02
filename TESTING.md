# Testing Documentation

Esta aplicación incluye tests unitarios y de integración completos usando Vitest y React Testing Library.

## 🧪 Stack de Testing

- **Vitest**: Framework de testing rápido y moderno
- **React Testing Library**: Testing de componentes React
- **@testing-library/user-event**: Simulación de interacciones de usuario
- **@testing-library/jest-dom**: Matchers personalizados para DOM
- **jsdom**: Entorno DOM para testing

## 📁 Estructura de Tests

```
src/tests/
├── setup.ts                          # Configuración global de tests
├── utils/
│   └── test-utils.tsx                # Utilidades de testing reutilizables
├── unit/                             # Tests unitarios
│   ├── services/
│   │   ├── token.service.test.ts     # Tests de TokenService
│   │   └── auth.service.test.ts      # Tests de AuthService
│   └── hooks/
│       └── useForm.test.ts           # Tests de useForm hook
└── integration/                      # Tests de integración
    └── Login.test.tsx                # Tests de Login component
```

## 🚀 Comandos de Testing

### Ejecutar tests en modo watch
```bash
npm test
```

### Ejecutar tests una vez (CI)
```bash
npm run test:run
```

### Ejecutar tests con UI interactiva
```bash
npm run test:ui
```

### Generar reporte de cobertura
```bash
npm run test:coverage
```

## 📊 Cobertura de Tests

### Tests Unitarios

#### TokenService (token.service.test.ts)
✅ **Coverage: 100%**
- [x] saveToken - Guarda token en localStorage
- [x] saveToken - Manejo de errores
- [x] getToken - Recupera token
- [x] getToken - Retorna null si no hay token
- [x] getToken - Manejo de errores
- [x] removeToken - Elimina token
- [x] removeToken - No falla si no existe token
- [x] decodeToken - Decodifica token válido
- [x] decodeToken - Retorna null para token inválido
- [x] decodeToken - Usa localStorage si no hay argumento
- [x] isTokenExpired - Token no expirado
- [x] isTokenExpired - Token expirado
- [x] isTokenExpired - Token inválido
- [x] isTokenExpired - Token sin campo exp
- [x] isAuthenticated - Usuario autenticado
- [x] isAuthenticated - Sin token
- [x] isAuthenticated - Token expirado
- [x] getTokenPayload - Retorna payload decodificado

#### AuthService (auth.service.test.ts)
✅ **Coverage: 100%**
- [x] login - Login exitoso
- [x] login - Login fallido
- [x] login - Errores de red
- [x] register - Registro exitoso
- [x] register - Contraseñas no coinciden
- [x] register - Errores de registro
- [x] logout - Llama removeToken
- [x] isAuthenticated - Retorna estado
- [x] getCurrentUser - Retorna usuario
- [x] getToken - Retorna token
- [x] verifyToken - Token válido
- [x] verifyToken - Sin token
- [x] verifyToken - Error de verificación

#### useForm Hook (useForm.test.ts)
✅ **Coverage: 100%**
- [x] Inicialización con valores por defecto
- [x] Manejo de cambios de input
- [x] Múltiples cambios de input
- [x] Reset de formulario
- [x] Set de valor individual
- [x] Preservación de otros campos

### Tests de Integración

#### Login Component (Login.test.tsx)
✅ **Coverage: 90%**
- [x] Renderiza formulario de login
- [x] Login exitoso
- [x] Muestra mensaje de error en fallo
- [x] Toggle de visibilidad de contraseña
- [x] Estado de loading
- [x] Validación de campos requeridos

## 🎯 Buenas Prácticas Implementadas

### 1. **Arrange-Act-Assert (AAA)**
Todos los tests siguen el patrón AAA:
```typescript
it('should save token to localStorage', () => {
  // Arrange
  tokenService = new TokenService();
  
  // Act
  tokenService.saveToken(mockToken);
  
  // Assert
  expect(localStorage.getItem('authToken')).toBe(mockToken);
});
```

### 2. **Mocking de Dependencias**
```typescript
vi.mock('../../../services');
vi.spyOn(authService, 'login').mockResolvedValue({...});
```

### 3. **Cleanup Automático**
El archivo `setup.ts` limpia localStorage/sessionStorage después de cada test.

### 4. **Tests Descriptivos**
Nombres de tests claros que describen el comportamiento esperado.

### 5. **Testing de User Interactions**
Uso de `userEvent` para simular interacciones reales:
```typescript
await user.type(usernameInput, 'testuser');
await user.click(submitButton);
```

### 6. **Accessibility Testing**
Tests usan queries accesibles (`getByLabelText`, `getByRole`).

## 📝 Cómo Escribir Tests

### Test Unitario de Servicio
```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { MyService } from '../../../services/my.service';

describe('MyService', () => {
  let service: MyService;

  beforeEach(() => {
    service = new MyService();
  });

  it('should do something', () => {
    const result = service.doSomething();
    expect(result).toBe(expectedValue);
  });
});
```

### Test de Componente
```typescript
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { render } from '../utils/test-utils';
import MyComponent from '../../components/MyComponent';

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

### Test de Hook
```typescript
import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useMyHook } from '../../../hooks/useMyHook';

describe('useMyHook', () => {
  it('should return initial value', () => {
    const { result } = renderHook(() => useMyHook());
    expect(result.current.value).toBe(initialValue);
  });
});
```

## 🔍 Debugging Tests

### Ver tests en UI interactiva
```bash
npm run test:ui
```

### Usar `screen.debug()` en tests
```typescript
it('should render', () => {
  render(<MyComponent />);
  screen.debug(); // Imprime el DOM actual
});
```

### Logs de consola
Los tests automáticamente capturan console.log, console.error, etc.

## 🎨 Utilidades de Testing

### CustomRender
Renderiza componentes con todos los providers necesarios:
```typescript
import { render } from '../utils/test-utils';

render(<MyComponent />); // Ya incluye ThemeProvider, LanguageProvider
```

## 📈 Métricas de Cobertura

Target de cobertura:
- **Statements**: 80%+
- **Branches**: 75%+
- **Functions**: 80%+
- **Lines**: 80%+

## 🚧 Tests Pendientes

### Componentes
- [ ] Register component
- [ ] ViewToken component
- [ ] PasswordInput component
- [ ] Header component
- [ ] Auth component (tabs)

### Servicios
- [ ] HttpClient service

### Contexts
- [ ] ThemeContext
- [ ] LanguageContext

## 🔄 CI/CD Integration

Los tests se pueden integrar en CI/CD:

```yaml
# GitHub Actions example
- name: Run tests
  run: npm run test:run

- name: Generate coverage
  run: npm run test:coverage
```

## 📚 Recursos

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
