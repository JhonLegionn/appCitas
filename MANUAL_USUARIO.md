# Manual de Usuario - App de Reservas de Citas

## 📱 Descripción
Aplicación móvil híbrida desarrollada con React Native y Expo que permite a los usuarios gestionar citas médicas de manera eficiente.

## ✨ Características Principales

### 🔐 Autenticación
- **Registro de usuarios**: Crear cuenta con email y contraseña
- **Inicio de sesión**: Acceso seguro con Firebase Auth
- **Gestión de sesión**: Mantenimiento automático de la sesión del usuario

### 📅 Gestión de Citas
- **Reservar citas**: Selección de fecha, hora y motivo
- **Selector intuitivo**: DateTimePicker nativo para mejor experiencia
- **Validaciones**: Verificación de datos antes de guardar
- **Almacenamiento**: Datos guardados en Firebase Firestore

### 🔔 Notificaciones
- **Recordatorios automáticos**: Notificación 15 minutos antes de la cita
- **Sistema de prueba**: Función para probar notificaciones
- **Programación inteligente**: Solo para citas futuras

### 📋 Historial
- **Lista completa**: Todas las citas del usuario ordenadas por fecha
- **Estado visual**: Diferenciación entre citas pasadas y futuras
- **Detalles completos**: Fecha, hora y motivo de cada cita

## 🚀 Instalación y Configuración

### Prerrequisitos
```bash
# Instalar Node.js (v16 o superior)
# Instalar Expo CLI globalmente
npm install -g expo-cli
```

### Configuración del Proyecto
1. **Clonar y configurar**:
```bash
cd reservas-citas-app
npm install
```

2. **Configurar Firebase**:
   - Crear proyecto en [Firebase Console](https://console.firebase.google.com)
   - Habilitar Authentication (Email/Password)
   - Crear base de datos Firestore
   - Copiar configuración en `firebaseConfig.js`:

```javascript
const firebaseConfig = {
  apiKey: "tu-api-key",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "tu-app-id"
};
```

3. **Ejecutar la aplicación**:
```bash
npm start
```

## 📖 Guía de Uso

### Primer Uso
1. **Registro**: Crear cuenta con email válido y contraseña segura
2. **Verificación**: Confirmar que se puede iniciar sesión
3. **Exploración**: Familiarizarse con la interfaz

### Reservar una Cita
1. **Seleccionar fecha**: Usar el botón "Seleccionar fecha y hora"
2. **Elegir horario**: Usar el selector nativo de fecha/hora
3. **Escribir motivo**: Describir el propósito de la cita
4. **Confirmar**: Presionar "Reservar Cita"
5. **Verificación**: Revisar la confirmación y notificación programada

### Gestionar Historial
- **Ver citas**: Scroll en la sección "Historial de Citas"
- **Identificar estado**: Verde para futuras, púrpura para pasadas
- **Revisar detalles**: Fecha, hora y motivo claramente mostrados

### Notificaciones
- **Automáticas**: Se programan al crear cada cita
- **Prueba**: Usar "Probar Notificación" para verificar funcionamiento
- **Timing**: 15 minutos antes de la hora programada

## 🏗️ Estructura del Proyecto

```
reservas-citas-app/
├── components/           # Componentes reutilizables
│   ├── LoginScreen.js   # Pantalla de autenticación
│   ├── ReservaScreen.js # Formulario de reserva
│   └── HistorialScreen.js # Lista de citas
├── services/            # Servicios de la aplicación
│   └── NotificationService.js # Gestión de notificaciones
├── App.js              # Componente principal
├── firebaseConfig.js   # Configuración de Firebase
└── package.json        # Dependencias del proyecto
```

## 🔧 Tecnologías Utilizadas

- **React Native**: Framework para desarrollo móvil
- **Expo**: Plataforma de desarrollo y distribución
- **Firebase Auth**: Autenticación de usuarios
- **Firebase Firestore**: Base de datos NoSQL
- **DateTimePicker**: Selector nativo de fecha/hora
- **Firebase Cloud Messaging**: Notificaciones push (simuladas)

## 🐛 Troubleshooting

### Problemas Comunes

**Error de Firebase**:
- Verificar configuración en `firebaseConfig.js`
- Confirmar que Authentication está habilitado
- Revisar reglas de Firestore

**Notificaciones no funcionan**:
- Las notificaciones son simuladas con `setTimeout`
- Solo se programan para citas futuras
- Verificar que la fecha seleccionada sea posterior a la actual

**Problemas de compilación**:
```bash
# Limpiar caché
npm start --clear

# Reinstalar dependencias
rm -rf node_modules
npm install
```

## 🚀 Siguientes Pasos

### Mejoras Sugeridas
1. **Notificaciones reales**: Implementar FCM completo
2. **Edición de citas**: Permitir modificar citas existentes
3. **Categorías**: Diferentes tipos de citas
4. **Recordatorios múltiples**: Varios avisos por cita
5. **Sincronización**: Backup en la nube
6. **Tema oscuro**: Soporte para modo nocturno

### Deployment
- **Android**: `expo build:android`
- **iOS**: `expo build:ios` (requiere cuenta de desarrollador)
- **Web**: `expo build:web`

## 📞 Soporte
Para problemas técnicos o sugerencias, revisar la documentación de:
- [Expo](https://docs.expo.dev/)
- [Firebase](https://firebase.google.com/docs)
- [React Native](https://reactnative.dev/docs/getting-started)

---
*Aplicación desarrollada para fines educativos - Agosto 2025*
