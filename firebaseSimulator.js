// Simulador de Firebase para demo local
import AsyncStorage from '@react-native-async-storage/async-storage';

// Simulador de autenticación
export const authSimulator = {
  currentUser: null,
  users: new Map(),

  async signInWithEmailAndPassword(email, password) {
    const userKey = `user_${email}`;
    const userData = await AsyncStorage.getItem(userKey);
    
    if (!userData) {
      throw new Error('Usuario no encontrado');
    }
    
    const user = JSON.parse(userData);
    if (user.password !== password) {
      throw new Error('Contraseña incorrecta');
    }
    
    this.currentUser = { uid: user.uid, email: user.email };
    return this.currentUser;
  },

  async createUserWithEmailAndPassword(email, password) {
    const userKey = `user_${email}`;
    const existingUser = await AsyncStorage.getItem(userKey);
    
    if (existingUser) {
      throw new Error('El usuario ya existe');
    }
    
    const uid = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    const user = { uid, email, password };
    
    await AsyncStorage.setItem(userKey, JSON.stringify(user));
    this.currentUser = { uid, email };
    return this.currentUser;
  },

  async signOut() {
    this.currentUser = null;
  },

  onAuthStateChanged(callback) {
    callback(this.currentUser);
    return () => {}; // unsubscribe function
  }
};

// Simulador de Firestore
export const firestoreSimulator = {
  async addDoc(collectionRef, data) {
    const docId = 'doc_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    const key = `${collectionRef.collection}_${data.uid}`;
    
    const existingDocs = await AsyncStorage.getItem(key);
    const docs = existingDocs ? JSON.parse(existingDocs) : [];
    
    const newDoc = { id: docId, ...data };
    docs.push(newDoc);
    
    await AsyncStorage.setItem(key, JSON.stringify(docs));
    return { id: docId };
  },

  async getDocs(queryRef) {
    const key = `${queryRef.collection}_${queryRef.uid}`;
    const docs = await AsyncStorage.getItem(key);
    
    return {
      docs: docs ? JSON.parse(docs).map(doc => ({
        id: doc.id,
        data: () => doc
      })) : []
    };
  }
};

// Helper functions para mantener compatibilidad
export const collection = (db, name) => ({ collection: name });
export const query = (collectionRef, ...constraints) => ({ 
  collection: collectionRef.collection,
  uid: constraints[0]?.value || null
});
export const where = (field, op, value) => ({ field, op, value });
export const addDoc = firestoreSimulator.addDoc;
export const getDocs = firestoreSimulator.getDocs;

// Timestamp simulator
export const Timestamp = {
  fromDate: (date) => ({
    toDate: () => date,
    seconds: Math.floor(date.getTime() / 1000),
    nanoseconds: (date.getTime() % 1000) * 1000000
  }),
  now: () => Timestamp.fromDate(new Date())
};
