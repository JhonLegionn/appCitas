import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const ReservaScreen = ({ 
  date, 
  setDate, 
  showPicker, 
  setShowPicker, 
  motivo, 
  setMotivo, 
  reservarCita 
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reservar Nueva Cita</Text>
      
      <View style={styles.section}>
        <Text style={styles.label}>Fecha y Hora:</Text>
        <Button 
          title="Seleccionar fecha y hora" 
          onPress={() => setShowPicker(true)}
          color="#007AFF"
        />
        {showPicker && (
          <DateTimePicker
            value={date}
            mode="datetime"
            display="default"
            minimumDate={new Date()}
            onChange={(e, selectedDate) => {
              setShowPicker(false);
              if (selectedDate) setDate(selectedDate);
            }}
          />
        )}
        <Text style={styles.selectedDate}>
          Fecha seleccionada: {date.toLocaleString('es-ES')}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Motivo de la cita:</Text>
        <TextInput 
          placeholder="Describe el motivo de tu cita..." 
          value={motivo} 
          onChangeText={setMotivo} 
          style={styles.textArea}
          multiline
          numberOfLines={3}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button 
          title="Reservar Cita" 
          onPress={reservarCita}
          color="#34C759"
        />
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
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  section: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  selectedDate: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    fontSize: 16,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    marginTop: 10,
    borderRadius: 8,
    overflow: 'hidden',
  },
});

export default ReservaScreen;
