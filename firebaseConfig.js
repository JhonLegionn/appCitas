// Configuración de Firebase
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Configuración de Firebase para demo - Reemplazar con tus credenciales
const firebaseConfig = {
  apiKey: 'AIzaSyDemo123456789DemoApiKey',
  authDomain: 'reservas-citas-demo.firebaseapp.com',
  projectId: 'reservas-citas-demo',
  storageBucket: 'reservas-citas-demo.appspot.com',
  messagingSenderId: '123456789012',
  appId: '1:123456789012:web:demo123456789',
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar servicios
export const auth = getAuth(app);
export const db = getFirestore(app);

// Para desarrollo local, puedes usar el emulador de Firebase
// import { connectAuthEmulator } from 'firebase/auth';
// import { connectFirestoreEmulator } from 'firebase/firestore';
// 
// if (__DEV__) {
//   connectAuthEmulator(auth, 'http://localhost:9099');
//   connectFirestoreEmulator(db, 'localhost', 8080);
// }
