import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Modal
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {colors} from '../utils/colors';
import VaccineTraceabilityService from '../services/VaccineTraceabilityService';

const VaccinationTrackingScreen = () => {
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [userDID, setUserDID] = useState(null);
  const [vaccinationHistory, setVaccinationHistory] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [showUploadModal, setShowUploadModal] = useState(false);

  useEffect(() => {
    initializeService();
  }, []);

  const initializeService = async () => {
    setLoading(true);
    try {
      const result = await VaccineTraceabilityService.initialize();
      if (result.success) {
        setInitialized(true);
        setUserDID(result.userDID);
        await loadVaccinationHistory();
        await loadRecommendations();
      } else {
        Alert.alert('Error', 'No se pudo inicializar el servicio de trazabilidad');
      }
    } catch (error) {
      Alert.alert('Error', 'Error al inicializar: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const loadVaccinationHistory = async () => {
    try {
      const history = await VaccineTraceabilityService.getVaccinationHistory('user_123');
      setVaccinationHistory(history);
    } catch (error) {
      console.error('Error loading history:', error);
    }
  };

  const loadRecommendations = async () => {
    try {
      // Mock user data - implementar según tu sistema
      const userData = {
        age: 16,
        gender: 'female',
        location: 'Ciudad de México',
        riskFactors: []
      };
      
      const history = vaccinationHistory || { vaccines: [] };
      // Las recomendaciones se cargarían desde Bedrock
      setRecommendations([
        {
          id: '1',
          type: 'vaccination',
          priority: 'high',
          title: 'Primera dosis HPV recomendada',
          description: 'Basado en tu edad y perfil, se recomienda iniciar la serie de vacunación HPV.',
          action: 'Agendar cita para vacunación',
          timeline: 'En las próximas 2 semanas'
        }
      ]);
    } catch (error) {
      console.error('Error loading recommendations:', error);
    }
  };

  const handleUploadCertificate = async () => {
    setLoading(true);
    try {
      const result = await VaccineTraceabilityService.uploadVaccinationCertificate();
      
      if (result.success) {
        setShowUploadModal(true);
        // Aquí podrías procesar el certificado subido
        Alert.alert(
          'Certificado Subido',
          'El certificado se ha subido correctamente. Ahora puedes completar los datos de vacunación.',
          [
            {
              text: 'Completar Datos',
              onPress: () => processVaccinationData(result.file)
            }
          ]
        );
      } else {
        Alert.alert('Error', result.error);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo subir el certificado');
    } finally {
      setLoading(false);
    }
  };

  const processVaccinationData = async (certificateFile) => {
    // Mock vaccination data - en producción esto vendría de un formulario
    const vaccinationData = {
      patientName: 'Usuario Ejemplo',
      vaccine: 'HPV Gardasil 9',
      date: new Date().toISOString(),
      provider: 'Centro de Salud Ejemplo',
      batchNumber: 'HPV2024001',
      dose: 1,
      administrator: 'Dr. Ejemplo'
    };

    const userData = {
      id: 'user_123',
      age: 16,
      gender: 'female',
      location: 'Ciudad de México'
    };

    setLoading(true);
    try {
      const result = await VaccineTraceabilityService.processVaccination(
        userData,
        vaccinationData,
        certificateFile.uri
      );

      if (result.success) {
        Alert.alert(
          'Vacunación Registrada',
          'La vacunación se ha registrado exitosamente en blockchain y se ha creado tu credencial verificable.',
          [
            {
              text: 'Ver Detalles',
              onPress: () => showVaccinationDetails(result)
            }
          ]
        );
        
        // Recargar datos
        await loadVaccinationHistory();
        await loadRecommendations();
      } else {
        Alert.alert('Error', result.error);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo procesar la vacunación');
    } finally {
      setLoading(false);
    }
  };

  const showVaccinationDetails = (result) => {
    Alert.alert(
      'Detalles de Registro',
      `Credencial ID: ${result.credential.id}\n` +
      `Hash Blockchain: ${result.blockchain.transactionHash}\n` +
      `Bloque: ${result.blockchain.blockNumber}\n` +
      `Certificado Hash: ${result.certificate.hash}`
    );
  };

  const confirmRecommendation = async (recommendation) => {
    Alert.alert(
      'Confirmar Vacunación',
      `¿Deseas confirmar que recibiste: ${recommendation.title}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: () => handleUploadCertificate()
        }
      ]
    );
  };

  const verifyVaccination = async (vaccineHash) => {
    setLoading(true);
    try {
      const result = await VaccineTraceabilityService.verifyVaccination(vaccineHash);
      
      if (result.verified) {
        Alert.alert(
          'Verificación Exitosa',
          'La vacunación ha sido verificada en blockchain.',
          [
            {
              text: 'Ver Transacción',
              onPress: () => Alert.alert('Hash de Transacción', result.transactionHash)
            }
          ]
        );
      } else {
        Alert.alert('Error de Verificación', result.error || 'No se pudo verificar la vacunación');
      }
    } catch (error) {
      Alert.alert('Error', 'Error al verificar la vacunación');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !initialized) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Inicializando servicios...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header con DID del usuario */}
      <View style={styles.header}>
        <Icon name="verified-user" size={40} color={colors.primary} />
        <Text style={styles.headerTitle}>Trazabilidad de Vacunas</Text>
        {userDID && (
          <Text style={styles.didText}>DID: {userDID.substring(0, 20)}...</Text>
        )}
      </View>

      {/* Recomendaciones Personalizadas */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recomendaciones Personalizadas</Text>
        {recommendations.map((rec) => (
          <View key={rec.id} style={styles.recommendationCard}>
            <View style={styles.recommendationHeader}>
              <Icon 
                name="priority-high" 
                size={20} 
                color={rec.priority === 'high' ? colors.error : colors.warning} 
              />
              <Text style={styles.recommendationTitle}>{rec.title}</Text>
            </View>
            <Text style={styles.recommendationDescription}>{rec.description}</Text>
            <Text style={styles.recommendationTimeline}>Plazo: {rec.timeline}</Text>
            <TouchableOpacity 
              style={styles.confirmButton}
              onPress={() => confirmRecommendation(rec)}
            >
              <Text style={styles.confirmButtonText}>Confirmar Vacunación</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Historial de Vacunación */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Historial de Vacunación</Text>
        {vaccinationHistory?.vaccines?.length > 0 ? (
          vaccinationHistory.vaccines.map((vaccine, index) => (
            <View key={index} style={styles.vaccineCard}>
              <View style={styles.vaccineHeader}>
                <Icon name="vaccines" size={24} color={colors.success} />
                <View style={styles.vaccineInfo}>
                  <Text style={styles.vaccineDate}>
                    {new Date(vaccine.date).toLocaleDateString()}
                  </Text>
                  <Text style={styles.vaccineStatus}>
                    {vaccine.verified ? 'Verificado' : 'Pendiente'}
                  </Text>
                </View>
                <TouchableOpacity 
                  onPress={() => verifyVaccination(vaccine.hash)}
                  style={styles.verifyButton}
                >
                  <Icon name="verified" size={20} color={colors.primary} />
                </TouchableOpacity>
              </View>
              <Text style={styles.vaccineHash}>Hash: {vaccine.hash.substring(0, 16)}...</Text>
            </View>
          ))
        ) : (
          <Text style={styles.noDataText}>No hay vacunaciones registradas</Text>
        )}
      </View>

      {/* Botón para subir certificado */}
      <TouchableOpacity 
        style={styles.uploadButton}
        onPress={handleUploadCertificate}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <>
            <Icon name="cloud-upload" size={24} color={colors.white} />
            <Text style={styles.uploadButtonText}>Subir Certificado de Vacunación</Text>
          </>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: colors.text,
  },
  header: {
    backgroundColor: colors.white,
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 10,
  },
  didText: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 5,
  },
  section: {
    backgroundColor: colors.white,
    margin: 10,
    padding: 15,
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
  },
  recommendationCard: {
    backgroundColor: colors.lightGray,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  recommendationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginLeft: 8,
    flex: 1,
  },
  recommendationDescription: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 8,
  },
  recommendationTimeline: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  confirmButton: {
    backgroundColor: colors.primary,
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  vaccineCard: {
    backgroundColor: colors.lightGray,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  vaccineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  vaccineInfo: {
    flex: 1,
    marginLeft: 10,
  },
  vaccineDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  vaccineStatus: {
    fontSize: 12,
    color: colors.success,
  },
  verifyButton: {
    padding: 5,
  },
  vaccineHash: {
    fontSize: 12,
    color: colors.gray,
    fontFamily: 'monospace',
  },
  noDataText: {
    textAlign: 'center',
    color: colors.gray,
    fontStyle: 'italic',
    padding: 20,
  },
  uploadButton: {
    backgroundColor: colors.primary,
    margin: 20,
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default VaccinationTrackingScreen;