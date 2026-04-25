# 🚗 FixingGo — Asistencia Vial en Tu Ciudad

**FixingGo** es una aplicación de asistencia vial que permite a los conductores encontrar servicios de ayuda (talleres mecánicos, grúas, vulcanizadoras, etc.) cerca de su ubicación en tiempo real.

---

## ✨ Características

- 📍 **Geolocalización** — Detecta tu ciudad/municipio automáticamente
- 🗺️ **Mapa interactivo** — Visualiza servicios cercanos en Google Maps
- 🔍 **Búsqueda y filtros** — Filtra por categoría o busca por nombre/ciudad
- 🔐 **Autenticación Firebase** — Inicio de sesión con Google o email/contraseña
- ⭐ **Reseñas** — Califica y comenta los servicios
- 📞 **Contacto directo** — Llama o escribe por WhatsApp en un toque
- 🆘 **Números de emergencia** — Acceso rápido a policía, bomberos y cruz roja
- 📱 **Multiplataforma** — Funciona en web, Android e iOS (Capacitor)
- 🌐 **PWA** — Instalable como aplicación nativa en cualquier dispositivo

## 🏗️ Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | Vite + React + TypeScript |
| Autenticación | Firebase Authentication |
| Base de datos | Cloud Firestore |
| Hosting | Firebase Hosting |
| Mapas | Google Maps JavaScript API |
| Móvil | Capacitor (Android & iOS) |

---

## 🚀 Configuración del Proyecto

### 1. Prerrequisitos

- Node.js 18+ y npm
- Cuenta de Firebase (gratuita en [firebase.google.com](https://firebase.google.com))
- Cuenta de Google Cloud (para la API de Maps)

### 2. Clonar y configurar variables de entorno

```bash
git clone https://github.com/Robrivers95/FixingGo.git
cd FixingGo
npm install
cp .env.example .env
```

### 3. Configurar Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com)
2. Crea un nuevo proyecto
3. Activa **Authentication** → habilita Google y Email/Password
4. Activa **Cloud Firestore** en modo producción
5. Ve a **Project Settings** → **General** → **Your apps** → Agrega una Web App
6. Copia las credenciales al archivo `.env`

### 4. Configurar Google Maps

1. Ve a [Google Cloud Console](https://console.cloud.google.com)
2. Activa la **Maps JavaScript API** y **Geocoding API**
3. Crea una API Key y agrégala al `.env`

### 5. Configurar reglas de Firestore

```bash
npx firebase deploy --only firestore:rules,firestore:indexes
```

### 6. Poblar con datos de ejemplo

```bash
npm install firebase-admin
export GOOGLE_APPLICATION_CREDENTIALS="/ruta/a/serviceAccountKey.json"
node scripts/seed-firestore.mjs
```

---

## 💻 Desarrollo Local

```bash
npm run dev
```

---

## 🌐 Desplegar en Firebase Hosting

```bash
npm run deploy
```

---

## 📱 Build para Android

```bash
npm run build && npm run cap:sync && npm run cap:android
```

## 🍎 Build para iOS

```bash
npm run build && npm run cap:sync && npm run cap:open:ios
```

---

## 📁 Estructura del Proyecto

```
src/
├── components/         # Componentes reutilizables
│   ├── BottomNav.tsx   # Barra de navegación inferior
│   ├── ServiceCard.tsx # Tarjeta de proveedor de servicio
│   └── TopBar.tsx      # Barra superior
├── context/
│   └── AuthContext.tsx # Contexto de autenticación
├── firebase/
│   ├── auth.ts         # Funciones de autenticación
│   ├── config.ts       # Configuración de Firebase
│   └── firestore.ts    # Operaciones de base de datos
├── hooks/
│   └── useLocation.ts  # Hook de geolocalización
├── pages/
│   ├── Home.tsx        # Página principal
│   ├── Map.tsx         # Vista de mapa con Google Maps
│   ├── Services.tsx    # Listado de servicios
│   ├── ServiceDetail.tsx # Detalle de un servicio
│   ├── Profile.tsx     # Perfil del usuario
│   ├── Login.tsx       # Inicio de sesión
│   ├── Register.tsx    # Registro
│   └── ForgotPassword.tsx
└── types/
    └── index.ts        # Tipos TypeScript
```

---

## 🗃️ Categorías de Servicios

| ID | Nombre |
|----|--------|
| `taller` | Talleres mecánicos |
| `grua` | Grúas |
| `vulcanizadora` | Vulcanizadoras |
| `gasolinera` | Gasolineras |
| `hospital` | Hospitales |
| `policia` | Policía |
| `bomberos` | Bomberos |
| `otro` | Otros |

---

## 📄 Licencia

MIT — Libre para uso personal y comercial.
