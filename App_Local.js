import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, Alert, ScrollView, StyleSheet } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ReservaScreen from './components/ReservaScreen';
import HistorialScreen from './components/HistorialScreen';
import NotificationManager, { NotificationService } from './services/NotificationService';

export default function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [motivo, setMotivo] = useState('');
  const [citas, setCitas] = useState([]);

  useEffect(() => {
    checkAuthState();
  }, []);

  useEffect(() => {
    if (user) {
      cargarCitas(user.uid);
    }
  }, [user]);

  const checkAuthState = async () => {
    try {
      const userData = await AsyncStorage.getItem('currentUser');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.log('Error checking auth state:', error);
    }
  };

  const cargarCitas = async (uid) => {
    try {
      const citasData = await AsyncStorage.getItem(`citas_${uid}`);
      if (citasData) {
        const citasArray = JSON.parse(citasData);
        // Convertir fechas de string a Date objects
        const citasWithDates = citasArray.map(cita => ({
          ...cita,
          fecha: {
            toDate: () => new Date(cita.fecha.dateString)
          }
        }));
        setCitas(citasWithDates);
      }
    } catch (error) {
      console.log('Error cargando citas:', error);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor ingresa email y contraseña');
      return;
    }

    try {
      const userKey = `user_${email}`;
      const userData = await AsyncStorage.getItem(userKey);
      
      if (!userData) {
        Alert.alert('Error', 'Usuario no encontrado');
        return;
      }
      
      const user = JSON.parse(userData);
      if (user.password !== password) {
        Alert.alert('Error', 'Contraseña incorrecta');
        return;
      }
      
      const currentUser = { uid: user.uid, email: user.email };
      await AsyncStorage.setItem('currentUser', JSON.stringify(currentUser));
      setUser(currentUser);
      Alert.alert('Éxito', 'Sesión iniciada correctamente');
    } catch (error) {
      Alert.alert('Error', 'Error al iniciar sesión');
    }
  };

  const handleRegister = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor ingresa email y contraseña');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }

    try {
      const userKey = `user_${email}`;
      const existingUser = await AsyncStorage.getItem(userKey);
      
      if (existingUser) {
        Alert.alert('Error', 'El usuario ya existe');
        return;
      }
      
      const uid = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      const newUser = { uid, email, password };
      
      await AsyncStorage.setItem(userKey, JSON.stringify(newUser));
      
      const currentUser = { uid, email };
      await AsyncStorage.setItem('currentUser', JSON.stringify(currentUser));
      setUser(currentUser);
      Alert.alert('Éxito', 'Usuario registrado correctamente');
    } catch (error) {
      Alert.alert('Error', 'Error al registrar usuario');
    }
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('currentUser');
      setUser(null);
      setCitas([]);
      setEmail('');
      setPassword('');
    } catch (error) {
      console.log('Error al cerrar sesión:', error);
    }
  };

  const reservarCita = async () => {
    if (!motivo.trim()) {
      Alert.alert('Error', 'Escribe un motivo para la cita');
      return;
    }
    
    try {
      const nuevaCita = {
        id: 'cita_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        uid: user.uid,
        fecha: {
          dateString: date.toISOString(),
          toDate: () => date
        },
        motivo: motivo.trim(),
        createdAt: new Date().toISOString(),
      };

      const citasExistentes = await AsyncStorage.getItem(`citas_${user.uid}`);
      const citas = citasExistentes ? JSON.parse(citasExistentes) : [];
      citas.push(nuevaCita);
      
      await AsyncStorage.setItem(`citas_${user.uid}`, JSON.stringify(citas));
      
      cargarCitas(user.uid);
      
      // Programar notificación
      const notificationScheduled = NotificationService.scheduleNotification(date, motivo);
      
      Alert.alert(
        'Cita Reservada',
        `Tu cita ha sido reservada exitosamente.\n\n📅 ${date.toLocaleString('es-ES')}\n📝 ${motivo}${
          notificationScheduled ? '\n\n🔔 Recibirás una notificación 15 minutos antes.' : ''
        }`
      );
      
      setMotivo('');
    } catch (error) {
      Alert.alert('Error', 'No se pudo reservar la cita. Intenta de nuevo.');
      console.error('Error al reservar cita:', error);
    }
  };

  // Función para probar notificaciones
  const testNotification = () => {
    NotificationService.testNotification('Cita de prueba');
  };

  if (!user) {
    return (
      <View style={styles.loginContainer}>
        <Text style={styles.loginTitle}>Reservas de Citas</Text>
        <Text style={styles.loginSubtitle}>Iniciar sesión / Registrarse</Text>
        <TextInput 
          placeholder="Email" 
          value={email} 
          onChangeText={setEmail} 
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput 
          placeholder="Contraseña" 
          value={password} 
          onChangeText={setPassword} 
          secureTextEntry 
          style={styles.input}
        />
        <View style={styles.buttonContainer}>
          <Button title="Iniciar sesión" onPress={handleLogin} color="#007AFF" />
        </View>
        <View style={styles.buttonContainer}>
          <Button title="Registrarse" onPress={handleRegister} color="#34C759" />
        </View>
        <View style={styles.demoInfo}>
          <Text style={styles.demoText}>🚀 Demo con almacenamiento local</Text>
          <Text style={styles.demoSubtext}>Crea una cuenta de prueba para comenzar</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>¡Hola, {user.email}!</Text>
        <Button title="Cerrar sesión" onPress={handleLogout} color="#FF3B30" />
      </View>

      <ReservaScreen
        date={date}
        setDate={setDate}
        showPicker={showPicker}
        setShowPicker={setShowPicker}
        motivo={motivo}
        setMotivo={setMotivo}
        reservarCita={reservarCita}
      />

      <NotificationManager onTestNotification={testNotification} />

      <HistorialScreen citas={citas} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  loginTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#333',
  },
  loginSubtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  buttonContainer: {
    marginVertical: 8,
    borderRadius: 8,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  demoInfo: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#E3F2FD',
    borderRadius: 10,
  },
  demoText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    color: '#1976D2',
    marginBottom: 5,
  },
  demoSubtext: {
    fontSize: 14,
    textAlign: 'center',
    color: '#1976D2',
  },
});
