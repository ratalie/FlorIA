import BedrockService from './BedrockService';
import BlockchainService from './BlockchainService';
import DIDService from './DIDService';
import DocumentPicker from 'react-native-document-picker';
import RNFS from 'react-native-fs';

class VaccineTraceabilityService {
  constructor() {
    this.initialized = false;
  }

  /**
   * Inicializa todos los servicios necesarios
   */
  async initialize() {
    try {
      // Inicializar servicios
      await BlockchainService.initialize();
      
      // Cargar o generar DID del usuario
      let userDID = await DIDService.loadUserDID();
      if (!userDID) {
        const didData = await DIDService.generateUserDID();
        userDID = didData.did;
      }

      this.initialized = true;
      return { success: true, userDID };
    } catch (error) {
      console.error('Error initializing traceability service:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Procesa una nueva vacunación con recomendación personalizada
   * @param {Object} userData - Datos del usuario
   * @param {Object} vaccinationData - Datos de la vacunación
   * @param {string} certificatePath - Ruta del certificado subido
   */
  async processVaccination(userData, vaccinationData, certificatePath) {
    try {
      if (!this.initialized) {
        await this.initialize();
      }

      // 1. Generar recomendaciones personalizadas con Bedrock
      const vaccinationHistory = await this.getVaccinationHistory(userData.id);
      const recommendations = await BedrockService.generatePersonalizedRecommendations(
        userData, 
        vaccinationHistory
      );

      // 2. Procesar certificado de vacunación
      const certificateData = await this.processCertificate(certificatePath, vaccinationData);

      // 3. Crear credencial verificable W3C
      const credential = await DIDService.createVaccinationCredential(
        vaccinationData,
        'did:ethr:healthcare_provider' // DID del proveedor de salud
      );

      // 4. Registrar en blockchain
      const blockchainResult = await BlockchainService.recordVaccination(
        DIDService.userDID,
        vaccinationData,
        certificateData.hash
      );

      // 5. Guardar credencial localmente
      const credentialId = await DIDService.saveVaccinationCredential(credential);

      return {
        success: true,
        recommendations: recommendations,
        credential: {
          id: credentialId,
          jwt: credential.jwt,
          hash: credential.hash
        },
        blockchain: {
          transactionHash: blockchainResult.transactionHash,
          blockNumber: blockchainResult.blockNumber
        },
        certificate: {
          hash: certificateData.hash,
          verified: certificateData.verified
        }
      };
    } catch (error) {
      console.error('Error processing vaccination:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Confirma una vacunación recomendada
   * @param {string} recommendationId - ID de la recomendación
   * @param {Object} confirmationData - Datos de confirmación
   */
  async confirmRecommendedVaccination(recommendationId, confirmationData) {
    try {
      // Obtener datos del usuario
      const userData = await this.getUserData();
      
      // Procesar la confirmación como una nueva vacunación
      return await this.processVaccination(
        userData,
        confirmationData.vaccinationData,
        confirmationData.certificatePath
      );
    } catch (error) {
      console.error('Error confirming vaccination:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Permite al usuario subir un certificado de vacunación
   */
  async uploadVaccinationCertificate() {
    try {
      // Abrir selector de documentos
      const result = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf, DocumentPicker.types.images],
        copyTo: 'documentDirectory'
      });

      if (result && result[0]) {
        const file = result[0];
        
        // Leer el archivo
        const fileContent = await RNFS.readFile(file.fileCopyUri, 'base64');
        
        // Crear hash del archivo
        const fileHash = await this.createFileHash(fileContent);
        
        return {
          success: true,
          file: {
            name: file.name,
            type: file.type,
            size: file.size,
            uri: file.fileCopyUri,
            hash: fileHash,
            content: fileContent
          }
        };
      }
      
      return { success: false, error: 'No se seleccionó archivo' };
    } catch (error) {
      if (DocumentPicker.isCancel(error)) {
        return { success: false, error: 'Selección cancelada' };
      }
      
      console.error('Error uploading certificate:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Procesa un certificado de vacunación
   * @param {string} certificatePath - Ruta del certificado
   * @param {Object} vaccinationData - Datos de la vacunación
   */
  async processCertificate(certificatePath, vaccinationData) {
    try {
      // Leer el certificado
      const certificateContent = await RNFS.readFile(certificatePath, 'base64');
      
      // Crear hash del certificado
      const certificateHash = await this.createFileHash(certificateContent);
      
      // Crear datos estructurados del certificado
      const certificateData = {
        patientName: vaccinationData.patientName,
        vaccine: vaccinationData.vaccine,
        date: vaccinationData.date,
        provider: vaccinationData.provider,
        batchNumber: vaccinationData.batchNumber,
        fileHash: certificateHash,
        timestamp: Date.now()
      };

      // Crear hash de los datos estructurados
      const dataHash = BlockchainService.createCertificateHash(certificateData);

      return {
        hash: dataHash,
        fileHash: certificateHash,
        data: certificateData,
        verified: true
      };
    } catch (error) {
      console.error('Error processing certificate:', error);
      throw new Error('No se pudo procesar el certificado');
    }
  }

  /**
   * Obtiene el historial completo de vacunación del usuario
   * @param {string} userId - ID del usuario
   */
  async getVaccinationHistory(userId) {
    try {
      if (!DIDService.userDID) {
        await DIDService.loadUserDID();
      }

      // Obtener historial de blockchain
      const blockchainHistory = await BlockchainService.getVaccinationHistory(DIDService.userDID);
      
      // Obtener credenciales locales
      const localCredentials = await DIDService.exportCredentials();
      
      // Combinar y estructurar datos
      const history = {
        vaccines: [],
        credentials: localCredentials,
        blockchainRecords: blockchainHistory,
        lastUpdated: new Date().toISOString()
      };

      // Procesar registros de blockchain
      for (const record of blockchainHistory) {
        history.vaccines.push({
          hash: record.vaccineHash,
          date: record.date,
          verified: record.verified,
          onChain: true,
          transactionHash: record.transactionHash
        });
      }

      return history;
    } catch (error) {
      console.error('Error getting vaccination history:', error);
      return {
        vaccines: [],
        credentials: [],
        blockchainRecords: [],
        lastUpdated: new Date().toISOString()
      };
    }
  }

  /**
   * Verifica la autenticidad de una vacunación
   * @param {string} vaccineHash - Hash de la vacuna a verificar
   */
  async verifyVaccination(vaccineHash) {
    try {
      if (!DIDService.userDID) {
        throw new Error('DID del usuario no disponible');
      }

      // Verificar en blockchain
      const blockchainResult = await BlockchainService.verifyVaccination(
        DIDService.userDID,
        vaccineHash
      );

      return {
        verified: blockchainResult.success,
        transactionHash: blockchainResult.transactionHash,
        timestamp: Date.now()
      };
    } catch (error) {
      console.error('Error verifying vaccination:', error);
      return {
        verified: false,
        error: error.message
      };
    }
  }

  /**
   * Genera un reporte de vacunación verificable
   */
  async generateVaccinationReport() {
    try {
      const history = await this.getVaccinationHistory();
      const userData = await this.getUserData();

      // Crear presentación verificable
      const credentials = history.credentials.map(cred => cred.jwt);
      const presentation = await DIDService.createPresentation(
        credentials,
        'vaccination_report_' + Date.now(),
        'healthcare.gov'
      );

      return {
        success: true,
        report: {
          user: userData,
          history: history,
          presentation: presentation,
          generatedAt: new Date().toISOString()
        }
      };
    } catch (error) {
      console.error('Error generating report:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Crea un hash de un archivo
   * @param {string} fileContent - Contenido del archivo en base64
   */
  async createFileHash(fileContent) {
    const crypto = require('react-native-crypto');
    return crypto.createHash('sha256').update(fileContent).digest('hex');
  }

  /**
   * Obtiene datos del usuario (mock - implementar según tu sistema)
   */
  async getUserData() {
    // Implementar según tu sistema de usuarios
    return {
      id: 'user_123',
      name: 'Usuario Ejemplo',
      age: 16,
      gender: 'female',
      location: 'Ciudad de México',
      riskFactors: [],
      preferences: {}
    };
  }

  /**
   * Obtiene el estado de inicialización
   */
  isInitialized() {
    return this.initialized;
  }
}

export default new VaccineTraceabilityService();