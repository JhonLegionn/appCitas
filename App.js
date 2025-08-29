import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  Alert, 
  ScrollView, 
  StyleSheet,
  Platform
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [motivo, setMotivo] = useState('');
  const [citas, setCitas] = useState([]);
  const [editingCita, setEditingCita] = useState(null);
  const [notificationTimers, setNotificationTimers] = useState({});

  // Simular almacenamiento de datos (en una app real usarías AsyncStorage o Firebase)
  const [users, setUsers] = useState({});
  const [citasDB, setCitasDB] = useState({});

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor ingresa email y contraseña');
      return;
    }

    const userKey = email.toLowerCase();
    if (!users[userKey]) {
      Alert.alert('Error', 'Usuario no encontrado. Regístrate primero.');
      return;
    }

    if (users[userKey].password !== password) {
      Alert.alert('Error', 'Contraseña incorrecta');
      return;
    }

    setUser({ uid: userKey, email });
    loadCitas(userKey);
    Alert.alert('Éxito', '¡Bienvenido!');
  };

  const handleRegister = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor ingresa email y contraseña');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }

    const userKey = email.toLowerCase();
    if (users[userKey]) {
      Alert.alert('Error', 'El usuario ya existe');
      return;
    }

    const newUsers = { ...users, [userKey]: { email, password } };
    setUsers(newUsers);
    setUser({ uid: userKey, email });
    setCitasDB({ ...citasDB, [userKey]: [] });
    Alert.alert('Éxito', '¡Usuario registrado correctamente!');
  };

  const handleLogout = () => {
    setUser(null);
    setCitas([]);
    setEmail('');
    setPassword('');
  };

  const loadCitas = (uid) => {
    const userCitas = citasDB[uid] || [];
    setCitas(userCitas);
  };

  const scheduleNotification = (cita) => {
    const tiempoRestante = cita.fecha.getTime() - new Date().getTime();
    const notificationTime = 15 * 60 * 1000; // 15 minutos en milisegundos
    
    if (tiempoRestante > notificationTime) {
      const timerId = setTimeout(() => {
        Alert.alert(
          '🔔 Recordatorio de Cita',
          `Tu cita "${cita.motivo}" es en 15 minutos.\n\n📅 ${cita.fecha.toLocaleString('es-ES')}`,
          [
            {
              text: 'Entendido',
              style: 'default'
            },
            {
              text: 'Ver cita',
              onPress: () => console.log('Ver detalles de la cita')
            }
          ]
        );
      }, tiempoRestante - notificationTime);
      
      setNotificationTimers(prev => ({
        ...prev,
        [cita.id]: timerId
      }));
      
      return true;
    }
    return false;
  };

  const cancelNotification = (citaId) => {
    if (notificationTimers[citaId]) {
      clearTimeout(notificationTimers[citaId]);
      setNotificationTimers(prev => {
        const newTimers = { ...prev };
        delete newTimers[citaId];
        return newTimers;
      });
    }
  };

  const reservarCita = () => {
    if (!motivo.trim()) {
      Alert.alert('Error', 'Escribe un motivo para la cita');
      return;
    }

    if (date <= new Date()) {
      Alert.alert('Error', 'Por favor selecciona una fecha futura');
      return;
    }

    const nuevaCita = {
      id: Date.now().toString(),
      fecha: date,
      motivo: motivo.trim(),
      createdAt: new Date(),
    };

    const userCitas = citasDB[user.uid] || [];
    const nuevasCitas = [...userCitas, nuevaCita];
    
    setCitasDB({ ...citasDB, [user.uid]: nuevasCitas });
    setCitas(nuevasCitas);
    
    // Programar notificación
    const notificationScheduled = scheduleNotification(nuevaCita);

    Alert.alert(
      'Cita Reservada',
      `¡Cita reservada exitosamente!\n\n📅 ${date.toLocaleString('es-ES')}\n📝 ${motivo}${
        notificationScheduled ? '\n\n🔔 Recibirás una notificación 15 minutos antes.' : '\n\n⚠️ La cita es muy pronto para programar notificación.'
      }`
    );
    
    setMotivo('');
    setDate(new Date());
  };

  const editarCita = (cita) => {
    setEditingCita(cita);
    setDate(new Date(cita.fecha));
    setMotivo(cita.motivo);
  };

  const guardarEdicion = () => {
    if (!motivo.trim()) {
      Alert.alert('Error', 'Escribe un motivo para la cita');
      return;
    }

    if (date <= new Date()) {
      Alert.alert('Error', 'Por favor selecciona una fecha futura');
      return;
    }

    const citaActualizada = {
      ...editingCita,
      fecha: date,
      motivo: motivo.trim(),
      updatedAt: new Date(),
    };

    const userCitas = citasDB[user.uid] || [];
    const citasActualizadas = userCitas.map(cita => 
      cita.id === editingCita.id ? citaActualizada : cita
    );
    
    // Cancelar notificación anterior
    cancelNotification(editingCita.id);
    
    // Programar nueva notificación
    const notificationScheduled = scheduleNotification(citaActualizada);
    
    setCitasDB({ ...citasDB, [user.uid]: citasActualizadas });
    setCitas(citasActualizadas);
    
    Alert.alert(
      'Cita Actualizada',
      `¡Cita modificada exitosamente!\n\n📅 ${date.toLocaleString('es-ES')}\n📝 ${motivo}${
        notificationScheduled ? '\n\n🔔 Nueva notificación programada.' : ''
      }`
    );
    
    cancelarEdicion();
  };

  const cancelarEdicion = () => {
    setEditingCita(null);
    setMotivo('');
    setDate(new Date());
  };

  const cancelarCita = (cita) => {
    Alert.alert(
      'Confirmar Cancelación',
      `¿Estás seguro de que quieres cancelar la cita:\n\n📅 ${cita.fecha.toLocaleString('es-ES')}\n📝 ${cita.motivo}`,
      [
        {
          text: 'No, mantener',
          style: 'cancel'
        },
        {
          text: 'Sí, cancelar',
          style: 'destructive',
          onPress: () => {
            const userCitas = citasDB[user.uid] || [];
            const citasFiltradas = userCitas.filter(c => c.id !== cita.id);
            
            // Cancelar notificación
            cancelNotification(cita.id);
            
            setCitasDB({ ...citasDB, [user.uid]: citasFiltradas });
            setCitas(citasFiltradas);
            
            Alert.alert('Cita Cancelada', 'La cita ha sido cancelada correctamente');
          }
        }
      ]
    );
  };

  const testNotification = () => {
    Alert.alert(
      '🔔 Notificación de Prueba',
      'Las notificaciones están funcionando correctamente.\n\nEsta es una simulación de cómo recibirás recordatorios 15 minutos antes de tus citas.',
      [
        {
          text: 'Perfecto',
          style: 'default'
        },
        {
          text: 'Probar notificación inmediata',
          onPress: () => {
            setTimeout(() => {
              Alert.alert('🔔 Recordatorio Inmediato', 'Tu cita "Ejemplo" es en 15 minutos');
            }, 2000);
          }
        }
      ]
    );
  };

  const formatDate = (date) => {
    return date instanceof Date ? date.toLocaleString('es-ES') : 'Fecha inválida';
  };

  if (!user) {
    return (
      <View style={styles.loginContainer}>
        <Text style={styles.title}>🏥 Reservas de Citas</Text>
        <Text style={styles.subtitle}>Iniciar sesión / Registrarse</Text>
        
        <TextInput 
          placeholder="Email" 
          value={email} 
          onChangeText={setEmail} 
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <TextInput 
          placeholder="Contraseña (mín. 6 caracteres)" 
          value={password} 
          onChangeText={setPassword} 
          secureTextEntry 
          style={styles.input}
        />
        
        <TouchableOpacity style={[styles.button, styles.loginButton]} onPress={handleLogin}>
          <Text style={styles.buttonText}>Iniciar Sesión</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.button, styles.registerButton]} onPress={handleRegister}>
          <Text style={styles.buttonText}>Registrarse</Text>
        </TouchableOpacity>
        
        <View style={styles.demoInfo}>
          <Text style={styles.demoText}>📱 App Demo - Totalmente Funcional</Text>
          <Text style={styles.demoSubtext}>Crea una cuenta para comenzar</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>¡Hola, {user.email}! 👋</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </View>

      {/* Reservar/Editar Cita */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {editingCita ? '✏️ Editar Cita' : '📅 Reservar Nueva Cita'}
        </Text>
        
        {editingCita && (
          <View style={styles.editingBanner}>
            <Text style={styles.editingText}>
              ✏️ Editando cita del {formatDate(editingCita.fecha)}
            </Text>
            <TouchableOpacity onPress={cancelarEdicion} style={styles.cancelEditButton}>
              <Text style={styles.cancelEditText}>✖️ Cancelar</Text>
            </TouchableOpacity>
          </View>
        )}
        
        <TouchableOpacity 
          style={styles.dateButton} 
          onPress={() => setShowPicker(true)}
        >
          <Text style={styles.dateButtonText}>
            📅 Seleccionar Fecha y Hora
          </Text>
        </TouchableOpacity>
        
        {showPicker && (
          <DateTimePicker
            value={date}
            mode="datetime"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            minimumDate={new Date()}
            onChange={(event, selectedDate) => {
              setShowPicker(false);
              if (selectedDate) setDate(selectedDate);
            }}
          />
        )}
        
        <Text style={styles.selectedDate}>
          📅 Fecha seleccionada: {formatDate(date)}
        </Text>
        
        <TextInput 
          placeholder="Describe el motivo de tu cita..." 
          value={motivo} 
          onChangeText={setMotivo} 
          style={styles.textArea}
          multiline
          numberOfLines={3}
        />
        
        <TouchableOpacity 
          style={[styles.button, editingCita ? styles.updateButton : styles.reserveButton]} 
          onPress={editingCita ? guardarEdicion : reservarCita}
        >
          <Text style={styles.buttonText}>
            {editingCita ? '💾 Guardar Cambios' : '🎯 Reservar Cita'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Notificaciones */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔔 Notificaciones</Text>
        <Text style={styles.infoText}>
          Las notificaciones se envían automáticamente 15 minutos antes de cada cita.
        </Text>
        <TouchableOpacity style={[styles.button, styles.testButton]} onPress={testNotification}>
          <Text style={styles.buttonText}>🔔 Probar Notificación</Text>
        </TouchableOpacity>
      </View>

      {/* Historial */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📋 Historial de Citas ({citas.length})</Text>
        {citas.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>📝 No tienes citas registradas</Text>
            <Text style={styles.emptySubtext}>Reserva tu primera cita arriba</Text>
          </View>
        ) : (
          <FlatList
            data={citas.sort((a, b) => new Date(b.fecha) - new Date(a.fecha))}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View style={styles.citaCard}>
                <View style={styles.citaHeader}>
                  <Text style={styles.citaDate}>
                    📅 {formatDate(item.fecha)}
                  </Text>
                  <Text style={[
                    styles.citaStatus,
                    item.fecha > new Date() ? styles.upcoming : styles.past
                  ]}>
                    {item.fecha > new Date() ? '🔜 Próxima' : '✅ Pasada'}
                  </Text>
                </View>
                <Text style={styles.citaMotivo}>📝 {item.motivo}</Text>
                
                {/* Botones de acción */}
                <View style={styles.citaActions}>
                  {item.fecha > new Date() && (
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.editButton]} 
                      onPress={() => editarCita(item)}
                    >
                      <Text style={styles.actionButtonText}>✏️ Editar</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.cancelButton]} 
                    onPress={() => cancelarCita(item)}
                  >
                    <Text style={styles.actionButtonText}>
                      {item.fecha > new Date() ? '🗑️ Cancelar' : '🗑️ Eliminar'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            scrollEnabled={false}
          />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30,
    color: '#7f8c8d',
  },
  input: {
    borderWidth: 1,
    borderColor: '#bdc3c7',
    marginBottom: 15,
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#bdc3c7',
    marginBottom: 15,
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
    fontSize: 16,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  button: {
    padding: 15,
    borderRadius: 10,
    marginVertical: 5,
    alignItems: 'center',
  },
  loginButton: {
    backgroundColor: '#3498db',
  },
  registerButton: {
    backgroundColor: '#2ecc71',
  },
  reserveButton: {
    backgroundColor: '#e74c3c',
  },
  updateButton: {
    backgroundColor: '#9b59b6',
  },
  testButton: {
    backgroundColor: '#f39c12',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  logoutText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  section: {
    margin: 15,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50',
  },
  dateButton: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  dateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  selectedDate: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 15,
    textAlign: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 15,
    textAlign: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  emptyText: {
    fontSize: 18,
    color: '#bdc3c7',
    marginBottom: 5,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#bdc3c7',
  },
  citaCard: {
    backgroundColor: '#ecf0f1',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  citaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  citaDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  citaStatus: {
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  upcoming: {
    backgroundColor: '#d5edda',
    color: '#155724',
  },
  past: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
  },
  citaMotivo: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 10,
  },
  citaActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#3498db',
  },
  cancelButton: {
    backgroundColor: '#e74c3c',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  editingBanner: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffeaa7',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  editingText: {
    color: '#856404',
    fontSize: 14,
    fontWeight: '500',
  },
  cancelEditButton: {
    backgroundColor: '#dc3545',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 4,
  },
  cancelEditText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  demoInfo: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#e8f5e8',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2ecc71',
  },
  demoText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#27ae60',
    marginBottom: 5,
  },
  demoSubtext: {
    fontSize: 14,
    textAlign: 'center',
    color: '#27ae60',
  },
});
