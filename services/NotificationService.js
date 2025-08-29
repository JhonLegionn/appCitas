import React from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';

const NotificationService = {
  // Simulación de notificación push 15 minutos antes
  scheduleNotification: (date, motivo) => {
    const now = new Date();
    const notificationTime = date.getTime() - now.getTime() - 15 * 60 * 1000; // 15 minutos antes
    
    if (notificationTime > 0) {
      setTimeout(() => {
        Alert.alert(
          '🔔 Recordatorio de Cita',
          `Tu cita "${motivo}" es en 15 minutos.\n\n📅 ${date.toLocaleString('es-ES')}`,
          [
            {
              text: 'Entendido',
              style: 'default'
            },
            {
              text: 'Ver detalles',
              onPress: () => console.log('Ver detalles de la cita')
            }
          ]
        );
      }, notificationTime);
      
      return true;
    }
    return false;
  },

  // Simulación de recordatorio inmediato para testing
  testNotification: (motivo) => {
    Alert.alert(
      '🔔 Notificación de Prueba',
      `Recordatorio de prueba para: "${motivo}"`,
      [{ text: 'OK' }]
    );
  }
};

const NotificationManager = ({ onTestNotification }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestión de Notificaciones</Text>
      <Text style={styles.description}>
        Las notificaciones se enviarán automáticamente 15 minutos antes de cada cita.
      </Text>
      
      <View style={styles.buttonContainer}>
        <Button
          title="Probar Notificación"
          onPress={onTestNotification}
          color="#FF9500"
        />
      </View>
      
      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>ℹ️ Información</Text>
        <Text style={styles.infoText}>
          • Las notificaciones se programan automáticamente al crear una cita{'\n'}
          • Solo se envían para citas futuras{'\n'}
          • En una implementación real, se usaría Firebase Cloud Messaging (FCM)
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    lineHeight: 22,
  },
  buttonContainer: {
    marginBottom: 20,
    borderRadius: 8,
    overflow: 'hidden',
  },
  infoContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export { NotificationService };
export default NotificationManager;
