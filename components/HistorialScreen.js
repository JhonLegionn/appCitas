import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const HistorialScreen = ({ citas }) => {
  const renderCita = ({ item }) => (
    <View style={styles.citaCard}>
      <View style={styles.dateContainer}>
        <Text style={styles.dateText}>
          {item.fecha.toDate().toLocaleDateString('es-ES')}
        </Text>
        <Text style={styles.timeText}>
          {item.fecha.toDate().toLocaleTimeString('es-ES', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </Text>
      </View>
      <View style={styles.motivoContainer}>
        <Text style={styles.motivoLabel}>Motivo:</Text>
        <Text style={styles.motivoText}>{item.motivo}</Text>
      </View>
      <View style={styles.statusContainer}>
        <Text style={[
          styles.statusText,
          item.fecha.toDate() > new Date() ? styles.upcoming : styles.past
        ]}>
          {item.fecha.toDate() > new Date() ? 'Próxima' : 'Pasada'}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Historial de Citas</Text>
      {citas.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No tienes citas registradas</Text>
          <Text style={styles.emptySubtext}>
            Reserva tu primera cita usando el formulario de arriba
          </Text>
        </View>
      ) : (
        <FlatList
          data={citas.sort((a, b) => b.fecha.toDate() - a.fecha.toDate())}
          keyExtractor={item => item.id}
          renderItem={renderCita}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  citaCard: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  timeText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  motivoContainer: {
    marginBottom: 10,
  },
  motivoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 5,
  },
  motivoText: {
    fontSize: 14,
    color: '#777',
    lineHeight: 20,
  },
  statusContainer: {
    alignItems: 'flex-end',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  upcoming: {
    backgroundColor: '#E3F2FD',
    color: '#1976D2',
  },
  past: {
    backgroundColor: '#F3E5F5',
    color: '#7B1FA2',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#bbb',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});

export default HistorialScreen;
