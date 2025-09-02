import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import PushNotification from 'react-native-push-notification';
import {colors} from '../utils/colors';

const RecordatoriosScreen = () => {
  const [recordatorios, setRecordatorios] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [nuevoRecordatorio, setNuevoRecordatorio] = useState({
    titulo: '',
    fecha: '',
    hora: '',
    centro: '',
    notas: '',
  });

  useEffect(() => {
    configurarNotificaciones();
    cargarRecordatorios();
  }, []);

  const configurarNotificaciones = () => {
    PushNotification.configure({
      onNotification: function(notification) {
        console.log('Notificación:', notification);
      },
      requestPermissions: true,
    });
  };

  const cargarRecordatorios = () => {
    // Recordatorios de ejemplo
    const recordatoriosEjemplo = [
      {
        id: 1,
        titulo: 'Primera dosis HPV - María',
        fecha: '2024-02-15',
        hora: '10:00',
        centro: 'Hospital General San Juan',
        notas: 'Llevar documento de identidad',
        completado: false,
      },
      {
        id: 2,
        titulo: 'Segunda dosis HPV - María',
        fecha: '2024-08-15',
        hora: '10:00',
        centro: 'Hospital General San Juan',
        notas: 'Recordar llevar carnet de vacunación',
        completado: false,
      },
    ];
    setRecordatorios(recordatoriosEjemplo);
  };

  const agregarRecordatorio = () => {
    if (!nuevoRecordatorio.titulo || !nuevoRecordatorio.fecha) {
      Alert.alert('Error', 'Por favor completa al menos el título y la fecha');
      return;
    }

    const recordatorio = {
      id: Date.now(),
      ...nuevoRecordatorio,
      completado: false,
    };

    setRecordatorios([...recordatorios, recordatorio]);
    programarNotificacion(recordatorio);
    
    setNuevoRecordatorio({
      titulo: '',
      fecha: '',
      hora: '',
      centro: '',
      notas: '',
    });
    setModalVisible(false);
    
    Alert.alert('Éxito', 'Recordatorio agregado correctamente');
  };

  const programarNotificacion = (recordatorio) => {
    const fechaNotificacion = new Date(`${recordatorio.fecha}T${recordatorio.hora || '09:00'}`);
    
    PushNotification.localNotificationSchedule({
      title: 'Recordatorio de Vacunación HPV',
      message: recordatorio.titulo,
      date: fechaNotificacion,
      allowWhileIdle: true,
    });
  };

  const marcarCompletado = (id) => {
    setRecordatorios(recordatorios.map(r => 
      r.id === id ? {...r, completado: !r.completado} : r
    ));
  };

  const eliminarRecordatorio = (id) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Estás seguro de que quieres eliminar este recordatorio?',
      [
        {text: 'Cancelar', style: 'cancel'},
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            setRecordatorios(recordatorios.filter(r => r.id !== id));
          },
        },
      ]
    );
  };

  const formatearFecha = (fecha) => {
    const date = new Date(fecha);
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const renderRecordatorio = (recordatorio) => (
    <View key={recordatorio.id} style={[
      styles.recordatorioCard,
      recordatorio.completado && styles.recordatorioCompletado
    ]}>
      <View style={styles.recordatorioHeader}>
        <TouchableOpacity
          onPress={() => marcarCompletado(recordatorio.id)}
          style={styles.checkbox}>
          <Icon
            name={recordatorio.completado ? 'check-circle' : 'radio-button-unchecked'}
            size={24}
            color={recordatorio.completado ? colors.success : colors.gray}
          />
        </TouchableOpacity>
        
        <View style={styles.recordatorioInfo}>
          <Text style={[
            styles.recordatorioTitulo,
            recordatorio.completado && styles.textoCompletado
          ]}>
            {recordatorio.titulo}
          </Text>
          
          <View style={styles.fechaContainer}>
            <Icon name="event" size={16} color={colors.primary} />
            <Text style={styles.fechaTexto}>
              {formatearFecha(recordatorio.fecha)}
            </Text>
          </View>
          
          {recordatorio.hora && (
            <View style={styles.horaContainer}>
              <Icon name="access-time" size={16} color={colors.primary} />
              <Text style={styles.horaTexto}>{recordatorio.hora}</Text>
            </View>
          )}
          
          {recordatorio.centro && (
            <View style={styles.centroContainer}>
              <Icon name="local-hospital" size={16} color={colors.secondary} />
              <Text style={styles.centroTexto}>{recordatorio.centro}</Text>
            </View>
          )}
          
          {recordatorio.notas && (
            <Text style={styles.notasTexto}>{recordatorio.notas}</Text>
          )}
        </View>
        
        <TouchableOpacity
          onPress={() => eliminarRecordatorio(recordatorio.id)}
          style={styles.botonEliminar}>
          <Icon name="delete" size={20} color={colors.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.titulo}>Mis Recordatorios</Text>
          <Text style={styles.subtitulo}>
            Mantén al día tus citas de vacunación HPV
          </Text>
        </View>

        <View style={styles.estadisticas}>
          <View style={styles.estadistica}>
            <Text style={styles.estadisticaNumero}>
              {recordatorios.filter(r => !r.completado).length}
            </Text>
            <Text style={styles.estadisticaLabel}>Pendientes</Text>
          </View>
          <View style={styles.estadistica}>
            <Text style={styles.estadisticaNumero}>
              {recordatorios.filter(r => r.completado).length}
            </Text>
            <Text style={styles.estadisticaLabel}>Completadas</Text>
          </View>
        </View>

        <View style={styles.recordatoriosContainer}>
          {recordatorios.length === 0 ? (
            <View style={styles.sinRecordatorios}>
              <Icon name="event-note" size={48} color={colors.gray} />
              <Text style={styles.sinRecordatoriosTexto}>
                No tienes recordatorios programados
              </Text>
              <Text style={styles.sinRecordatoriosSubtexto}>
                Agrega tu primera cita de vacunación
              </Text>
            </View>
          ) : (
            recordatorios.map(renderRecordatorio)
          )}
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.botonAgregar}
        onPress={() => setModalVisible(true)}>
        <Icon name="add" size={24} color={colors.white} />
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>Nuevo Recordatorio</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Título del recordatorio"
              value={nuevoRecordatorio.titulo}
              onChangeText={(text) => setNuevoRecordatorio({...nuevoRecordatorio, titulo: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Fecha (YYYY-MM-DD)"
              value={nuevoRecordatorio.fecha}
              onChangeText={(text) => setNuevoRecordatorio({...nuevoRecordatorio, fecha: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Hora (HH:MM)"
              value={nuevoRecordatorio.hora}
              onChangeText={(text) => setNuevoRecordatorio({...nuevoRecordatorio, hora: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Centro médico"
              value={nuevoRecordatorio.centro}
              onChangeText={(text) => setNuevoRecordatorio({...nuevoRecordatorio, centro: text})}
            />
            
            <TextInput
              style={[styles.input, styles.inputNotas]}
              placeholder="Notas adicionales"
              multiline
              value={nuevoRecordatorio.notas}
              onChangeText={(text) => setNuevoRecordatorio({...nuevoRecordatorio, notas: text})}
            />
            
            <View style={styles.modalBotones}>
              <TouchableOpacity
                style={[styles.modalBoton, styles.botonCancelar]}
                onPress={() => setModalVisible(false)}>
                <Text style={styles.textoBotonCancelar}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.modalBoton, styles.botonGuardar]}
                onPress={agregarRecordatorio}>
                <Text style={styles.textoBotonGuardar}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: colors.primary,
    padding: 20,
    paddingTop: 10,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  subtitulo: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.9,
    marginTop: 5,
  },
  estadisticas: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.white,
    margin: 15,
    padding: 20,
    borderRadius: 12,
    elevation: 2,
  },
  estadistica: {
    alignItems: 'center',
  },
  estadisticaNumero: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },
  estadisticaLabel: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: 5,
  },
  recordatoriosContainer: {
    padding: 15,
    paddingTop: 0,
  },
  recordatorioCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
  },
  recordatorioCompletado: {
    opacity: 0.7,
    backgroundColor: colors.lightGray,
  },
  recordatorioHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    marginRight: 12,
    marginTop: 2,
  },
  recordatorioInfo: {
    flex: 1,
  },
  recordatorioTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  textoCompletado: {
    textDecorationLine: 'line-through',
    color: colors.textLight,
  },
  fechaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  fechaTexto: {
    marginLeft: 6,
    fontSize: 14,
    color: colors.text,
    textTransform: 'capitalize',
  },
  horaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  horaTexto: {
    marginLeft: 6,
    fontSize: 14,
    color: colors.text,
  },
  centroContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  centroTexto: {
    marginLeft: 6,
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '500',
  },
  notasTexto: {
    fontSize: 13,
    color: colors.textLight,
    fontStyle: 'italic',
  },
  botonEliminar: {
    padding: 5,
  },
  sinRecordatorios: {
    alignItems: 'center',
    padding: 40,
  },
  sinRecordatoriosTexto: {
    fontSize: 18,
    color: colors.textLight,
    marginTop: 15,
    textAlign: 'center',
  },
  sinRecordatoriosSubtexto: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: 5,
    textAlign: 'center',
  },
  botonAgregar: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: colors.primary,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  inputNotas: {
    height: 80,
    textAlignVertical: 'top',
  },
  modalBotones: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  modalBoton: {
    flex: 0.48,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  botonCancelar: {
    backgroundColor: colors.lightGray,
  },
  botonGuardar: {
    backgroundColor: colors.primary,
  },
  textoBotonCancelar: {
    color: colors.text,
    fontWeight: 'bold',
  },
  textoBotonGuardar: {
    color: colors.white,
    fontWeight: 'bold',
  },
});

export default RecordatoriosScreen;