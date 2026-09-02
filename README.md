# Peor es Nada

Aplicación móvil de avisos comunitarios desarrollada con **Ionic + Angular + Capacitor**. Permite crear, visualizar y eliminar avisos con fotos, almacenados localmente en el dispositivo.

## 📱 Capturas de pantalla

| Home | Formulario | Aviso con foto |
|------|------------|----------------|
| Lista de avisos | Crear nuevo aviso | Detalle con imagen |

## 🚀 Tecnologías

- **Framework**: Ionic 8 + Angular 20
- **Lenguaje**: TypeScript 5.9
- **Runtime nativo**: Capacitor 8
- **Almacenamiento**: `@capacitor/preferences` (Key-Value local)
- **Cámara**: `@capacitor/camera` (captura y galería)
- **UI**: Ionic Components + Ionicons 7
- **Testing**: Jasmine + Karma
- **Linting**: ESLint + Angular ESLint

## 📦 Estructura del proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── aviso-card/      # Tarjeta visual de un aviso
│   │   └── confirmar-modal/ # Modal de confirmación para eliminar
│   ├── models/
│   │   └── aviso.ts         # Interfaz Aviso (id, titulo, descripcion, fecha, foto)
│   ├── pages/
│   │   └── formulario/      # Página para crear/editar avisos
│   ├── services/
│   │   ├── aviso.service.ts # Lógica de negocio + persistencia
│   │   └── aviso.spec.ts    # Tests unitarios del servicio
│   ├── home/                # Página principal (lista de avisos)
│   ├── app.routes.ts        # Rutas de la aplicación
│   └── app.component.ts     # Componente raíz
├── assets/                  # Imágenes, iconos, fuentes
├── environments/            # Configuración por entorno
├── theme/                   # Variables CSS globales (Ionic)
└── global.scss              # Estilos globales
```

## 🛠️ Instalación

```bash
# Clonar repositorio
git clone https://github.com/JimDanniels/peor-es-nada.git
cd peor-es-nada

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo (web)
npm start
# o: ionic serve
```

## 📱 Ejecución en dispositivos móviles

```bash
# Compilar para producción
npm run build

# Sincronizar con Capacitor
npx cap sync

# Android
npx cap open android

# iOS (requiere macOS + Xcode)
npx cap open ios
```

## 🧪 Tests y calidad

```bash
# Tests unitarios
npm test

# Linting
npm run lint

# Build de producción
npm run build
```

## 💾 Persistencia de datos

Los avisos se guardan en **`@capacitor/preferences`** (Key-Value storage nativo):
- Clave: `'avisos'`
- Formato: JSON stringificado
- Carga automática al iniciar la app
- Guardado inmediato en cada CRUD

## 🎯 Funcionalidades principales

| Función | Descripción |
|---------|-------------|
| **Listar avisos** | Home muestra tarjetas con título, descripción, fecha y foto |
| **Crear aviso** | Formulario validado (título ≥5 letras, descripción ≥20 chars + letras) |
| **Capturar foto** | Cámara nativa o galería → base64 |
| **Eliminar aviso** | Modal de confirmación + splice para mantener referencia |
| **Persistencia** | Datos sobreviven a reinicios de la app |

## 📋 Validaciones del formulario

- **Título**: Solo letras y espacios, mínimo 5 caracteres
- **Descripción**: Mínimo 20 caracteres, debe contener al menos una letra
- **Foto**: Requerida (cámara o galería)

## 🔧 Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Servidor dev con live reload |
| `npm run build` | Build de producción optimizado |
| `npm run watch` | Build en modo watch (desarrollo) |
| `npm test` | Ejecuta tests unitarios (Karma + Jasmine) |
| `npm run lint` | ESLint con reglas Angular/TypeScript |

## 📄 Licencia

Proyecto educativo - 2° Año Programación Híbrida

---

**Autor**: Daniel Gutiérrez  
**Repositorio**: https://github.com/JimDanniels/peor-es-nada