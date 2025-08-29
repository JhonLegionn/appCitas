# 🔥 Guía de Configuración Firebase

## Pasos para activar Firebase (Opcional)

### 1. Crear Proyecto Firebase
1. Ve a [Firebase Console](https://console.firebase.google.com)
2. Crea un nuevo proyecto
3. Nombre sugerido: `reservas-citas-app`

### 2. Configurar Authentication
1. En el panel de Firebase, ve a **Authentication**
2. Click en **Get Started**
3. Ve a la pestaña **Sign-in method**
4. Habilita **Email/Password**

### 3. Configurar Firestore Database
1. En el panel de Firebase, ve a **Firestore Database**
2. Click en **Create database**
3. Selecciona **Start in test mode** (para desarrollo)
4. Elige una ubicación (por ejemplo: `us-central`)

### 4. Obtener Configuración Web
1. En **Project Settings** (⚙️ > Project settings)
2. Scroll hasta **Your apps**
3. Click en **Web** (</> icon)
4. Registra tu app con nombre: `reservas-citas-web`
5. Copia la configuración que aparece

### 5. Reemplazar Configuración
Edita `firebaseConfig.js` y reemplaza con tus credenciales:

```javascript
const firebaseConfig = {
  apiKey: "tu-api-key-aqui",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com", 
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcd1234"
};
```

### 6. Cambiar a Firebase
1. Respalda `App.js` actual: `copy App.js App_Local.js`
2. Usa la versión Firebase: `copy App_Firebase.js App.js`
3. Reinicia la app: `npm start`

### 7. Reglas de Seguridad Firestore
En Firebase Console > Firestore > Rules, usa:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir lectura/escritura solo a usuarios autenticados
    match /citas/{document} {
      allow read, write: if request.auth != null 
                      && request.auth.uid == resource.data.uid;
    }
  }
}
```

## 🚀 Estado Actual

**La app funciona AHORA con:**
- ✅ **Almacenamiento local** (AsyncStorage)
- ✅ **Autenticación simulada** 
- ✅ **Persistencia de datos**
- ✅ **Todas las funcionalidades**

**Puedes cambiar a Firebase cuando:**
- Quieras datos en la nube
- Necesites sincronización entre dispositivos
- Requieras autenticación más robusta

## 🔧 Comandos Útiles

```bash
# Cambiar a Firebase
copy App_Firebase.js App.js

# Volver a local  
copy App_Local.js App.js

# Reiniciar app
npm start
```

## 📱 Demo Actual
- **URL**: http://localhost:19006 (web)
- **QR Code**: Disponible para móvil
- **Funciona**: ✅ Sin configuración adicional

La app está **100% funcional** ahora mismo con almacenamiento local.
