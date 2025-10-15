import Web3 from 'web3';
import {Keychain} from 'react-native-keychain';

class BlockchainService {
  constructor() {
    this.web3 = null;
    this.contract = null;
    this.account = null;
    this.contractABI = [
      {
        "inputs": [
          {"name": "_userDID", "type": "string"},
          {"name": "_vaccineHash", "type": "string"},
          {"name": "_certificateHash", "type": "string"},
          {"name": "_timestamp", "type": "uint256"}
        ],
        "name": "recordVaccination",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [{"name": "_userDID", "type": "string"}],
        "name": "getVaccinationHistory",
        "outputs": [
          {
            "components": [
              {"name": "vaccineHash", "type": "string"},
              {"name": "certificateHash", "type": "string"},
              {"name": "timestamp", "type": "uint256"},
              {"name": "verified", "type": "bool"}
            ],
            "name": "",
            "type": "tuple[]"
          }
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {"name": "_userDID", "type": "string"},
          {"name": "_vaccineHash", "type": "string"}
        ],
        "name": "verifyVaccination",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      }
    ];
  }

  /**
   * Inicializa la conexión con la blockchain
   */
  async initialize() {
    try {
      const rpcUrl = process.env.ETHEREUM_RPC_URL;
      if (!rpcUrl) {
        throw new Error('RPC URL no configurada');
      }

      this.web3 = new Web3(rpcUrl);
      
      // Obtener la clave privada del keychain seguro
      const credentials = await Keychain.getInternetCredentials('blockchain_account');
      if (credentials) {
        const account = this.web3.eth.accounts.privateKeyToAccount(credentials.password);
        this.web3.eth.accounts.wallet.add(account);
        this.account = account.address;
      }

      // Inicializar el contrato
      const contractAddress = process.env.CONTRACT_ADDRESS;
      if (contractAddress) {
        this.contract = new this.web3.eth.Contract(this.contractABI, contractAddress);
      }

      return true;
    } catch (error) {
      console.error('Error initializing blockchain:', error);
      return false;
    }
  }

  /**
   * Registra una vacunación en la blockchain
   * @param {string} userDID - DID del usuario
   * @param {Object} vaccinationData - Datos de la vacunación
   * @param {string} certificateHash - Hash del certificado
   */
  async recordVaccination(userDID, vaccinationData, certificateHash) {
    try {
      if (!this.contract || !this.account) {
        throw new Error('Blockchain no inicializada');
      }

      // Crear hash de los datos de vacunación
      const vaccineHash = this.web3.utils.keccak256(JSON.stringify({
        vaccine: vaccinationData.vaccine,
        date: vaccinationData.date,
        location: vaccinationData.location,
        provider: vaccinationData.provider
      }));

      const timestamp = Math.floor(Date.now() / 1000);

      // Ejecutar transacción
      const tx = await this.contract.methods.recordVaccination(
        userDID,
        vaccineHash,
        certificateHash,
        timestamp
      ).send({
        from: this.account,
        gas: 300000
      });

      return {
        success: true,
        transactionHash: tx.transactionHash,
        blockNumber: tx.blockNumber,
        vaccineHash: vaccineHash
      };
    } catch (error) {
      console.error('Error recording vaccination:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Obtiene el historial de vacunación de un usuario
   * @param {string} userDID - DID del usuario
   */
  async getVaccinationHistory(userDID) {
    try {
      if (!this.contract) {
        throw new Error('Contrato no inicializado');
      }

      const history = await this.contract.methods.getVaccinationHistory(userDID).call();
      
      return history.map(record => ({
        vaccineHash: record.vaccineHash,
        certificateHash: record.certificateHash,
        timestamp: parseInt(record.timestamp),
        verified: record.verified,
        date: new Date(parseInt(record.timestamp) * 1000).toISOString()
      }));
    } catch (error) {
      console.error('Error getting vaccination history:', error);
      return [];
    }
  }

  /**
   * Verifica una vacunación específica
   * @param {string} userDID - DID del usuario
   * @param {string} vaccineHash - Hash de la vacuna a verificar
   */
  async verifyVaccination(userDID, vaccineHash) {
    try {
      if (!this.contract || !this.account) {
        throw new Error('Blockchain no inicializada');
      }

      const tx = await this.contract.methods.verifyVaccination(
        userDID,
        vaccineHash
      ).send({
        from: this.account,
        gas: 100000
      });

      return {
        success: true,
        transactionHash: tx.transactionHash,
        verified: true
      };
    } catch (error) {
      console.error('Error verifying vaccination:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Crea un hash seguro para un certificado
   * @param {Object} certificateData - Datos del certificado
   */
  createCertificateHash(certificateData) {
    return this.web3.utils.keccak256(JSON.stringify({
      patientName: certificateData.patientName,
      vaccine: certificateData.vaccine,
      date: certificateData.date,
      provider: certificateData.provider,
      batchNumber: certificateData.batchNumber,
      signature: certificateData.signature
    }));
  }

  /**
   * Valida la integridad de un certificado
   * @param {Object} certificateData - Datos del certificado
   * @param {string} expectedHash - Hash esperado
   */
  validateCertificate(certificateData, expectedHash) {
    const calculatedHash = this.createCertificateHash(certificateData);
    return calculatedHash === expectedHash;
  }

  /**
   * Obtiene información de una transacción
   * @param {string} txHash - Hash de la transacción
   */
  async getTransactionInfo(txHash) {
    try {
      const tx = await this.web3.eth.getTransaction(txHash);
      const receipt = await this.web3.eth.getTransactionReceipt(txHash);
      
      return {
        hash: tx.hash,
        blockNumber: tx.blockNumber,
        from: tx.from,
        to: tx.to,
        gasUsed: receipt.gasUsed,
        status: receipt.status,
        timestamp: tx.timestamp
      };
    } catch (error) {
      console.error('Error getting transaction info:', error);
      return null;
    }
  }
}

export default new BlockchainService();