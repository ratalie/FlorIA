import {createJWT, verifyJWT} from 'did-jwt';
import {Resolver} from 'did-resolver';
import {getResolver as getEthrResolver} from 'ethr-did-resolver';
import {Keychain} from 'react-native-keychain';
import crypto from 'react-native-crypto';

class DIDService {
  constructor() {
    this.resolver = null;
    this.userDID = null;
    this.privateKey = null;
    this.initializeResolver();
  }

  /**
   * Inicializa el resolver DID
   */
  initializeResolver() {
    const providerConfig = {
      rpcUrl: process.env.ETHEREUM_RPC_URL,
      registry: process.env.DID_REGISTRY_ADDRESS
    };

    this.resolver = new Resolver({
      ...getEthrResolver(providerConfig)
    });
  }

  /**
   * Genera un nuevo DID para el usuario
   */
  async generateUserDID() {
    try {
      // Generar clave privada
      const privateKey = crypto.randomBytes(32).toString('hex');
      
      // Crear DID basado en Ethereum
      const publicKey = this.privateKeyToPublicKey(privateKey);
      const address = this.publicKeyToAddress(publicKey);
      const did = `did:ethr:${address}`;

      // Guardar de forma segura
      await Keychain.setInternetCredentials('user_did', did, privateKey);
      
      this.userDID = did;
      this.privateKey = privateKey;

      return {
        did: did,
        address: address,
        publicKey: publicKey
      };
    } catch (error) {
      console.error('Error generating DID:', error);
      throw new Error('No se pudo generar el DID del usuario');
    }
  }

  /**
   * Carga el DID existente del usuario
   */
  async loadUserDID() {
    try {
      const credentials = await Keychain.getInternetCredentials('user_did');
      if (credentials) {
        this.userDID = credentials.username;
        this.privateKey = credentials.password;
        return this.userDID;
      }
      return null;
    } catch (error) {
      console.error('Error loading DID:', error);
      return null;
    }
  }

  /**
   * Crea una credencial verificable W3C para vacunación
   * @param {Object} vaccinationData - Datos de la vacunación
   * @param {string} issuerDID - DID del emisor (centro médico)
   */
  async createVaccinationCredential(vaccinationData, issuerDID) {
    try {
      if (!this.userDID || !this.privateKey) {
        throw new Error('DID del usuario no disponible');
      }

      const credential = {
        '@context': [
          'https://www.w3.org/2018/credentials/v1',
          'https://w3id.org/vaccination/v1'
        ],
        type: ['VerifiableCredential', 'VaccinationCredential'],
        issuer: issuerDID,
        issuanceDate: new Date().toISOString(),
        credentialSubject: {
          id: this.userDID,
          vaccinationEvent: {
            vaccine: {
              type: 'HPV',
              name: vaccinationData.vaccineName,
              manufacturer: vaccinationData.manufacturer,
              batchNumber: vaccinationData.batchNumber
            },
            date: vaccinationData.date,
            location: vaccinationData.location,
            administrator: vaccinationData.administrator,
            dose: vaccinationData.dose,
            nextDueDate: vaccinationData.nextDueDate
          }
        },
        proof: {}
      };

      // Crear JWT firmado
      const jwt = await createJWT(
        {
          vc: credential,
          sub: this.userDID,
          iss: issuerDID
        },
        {
          issuer: issuerDID,
          signer: this.createSigner(this.privateKey)
        }
      );

      return {
        credential: credential,
        jwt: jwt,
        hash: this.createCredentialHash(credential)
      };
    } catch (error) {
      console.error('Error creating vaccination credential:', error);
      throw new Error('No se pudo crear la credencial de vacunación');
    }
  }

  /**
   * Verifica una credencial verificable
   * @param {string} jwt - JWT de la credencial
   */
  async verifyCredential(jwt) {
    try {
      const verified = await verifyJWT(jwt, {
        resolver: this.resolver,
        audience: this.userDID
      });

      return {
        verified: verified.verified,
        payload: verified.payload,
        issuer: verified.payload.iss,
        subject: verified.payload.sub,
        credential: verified.payload.vc
      };
    } catch (error) {
      console.error('Error verifying credential:', error);
      return {
        verified: false,
        error: error.message
      };
    }
  }

  /**
   * Crea una presentación verificable
   * @param {Array} credentials - Array de credenciales a presentar
   * @param {string} challenge - Desafío del verificador
   * @param {string} domain - Dominio del verificador
   */
  async createPresentation(credentials, challenge, domain) {
    try {
      const presentation = {
        '@context': [
          'https://www.w3.org/2018/credentials/v1',
          'https://www.w3.org/2018/credentials/examples/v1'
        ],
        type: ['VerifiablePresentation'],
        holder: this.userDID,
        verifiableCredential: credentials,
        proof: {}
      };

      const jwt = await createJWT(
        {
          vp: presentation,
          challenge: challenge,
          domain: domain
        },
        {
          issuer: this.userDID,
          signer: this.createSigner(this.privateKey)
        }
      );

      return {
        presentation: presentation,
        jwt: jwt
      };
    } catch (error) {
      console.error('Error creating presentation:', error);
      throw new Error('No se pudo crear la presentación');
    }
  }

  /**
   * Resuelve un DID para obtener su documento
   * @param {string} did - DID a resolver
   */
  async resolveDID(did) {
    try {
      const result = await this.resolver.resolve(did);
      return result.didDocument;
    } catch (error) {
      console.error('Error resolving DID:', error);
      return null;
    }
  }

  /**
   * Crea un hash de una credencial
   * @param {Object} credential - Credencial a hashear
   */
  createCredentialHash(credential) {
    const credentialString = JSON.stringify(credential, Object.keys(credential).sort());
    return crypto.createHash('sha256').update(credentialString).digest('hex');
  }

  /**
   * Crea un firmador para JWT
   * @param {string} privateKey - Clave privada
   */
  createSigner(privateKey) {
    return (data) => {
      const signature = crypto.createSign('sha256')
        .update(data)
        .sign(privateKey, 'hex');
      return signature;
    };
  }

  /**
   * Convierte clave privada a pública
   * @param {string} privateKey - Clave privada en hex
   */
  privateKeyToPublicKey(privateKey) {
    // Implementación simplificada - en producción usar librerías criptográficas apropiadas
    return crypto.createHash('sha256').update(privateKey).digest('hex');
  }

  /**
   * Convierte clave pública a dirección Ethereum
   * @param {string} publicKey - Clave pública
   */
  publicKeyToAddress(publicKey) {
    // Implementación simplificada - en producción usar librerías apropiadas
    return '0x' + crypto.createHash('sha256').update(publicKey).digest('hex').slice(-40);
  }

  /**
   * Exporta las credenciales del usuario
   */
  async exportCredentials() {
    try {
      const credentials = await Keychain.getAllInternetCredentials();
      const userCredentials = credentials.filter(cred => 
        cred.server.startsWith('vaccination_credential_')
      );

      return userCredentials.map(cred => ({
        id: cred.server,
        credential: JSON.parse(cred.username),
        jwt: cred.password
      }));
    } catch (error) {
      console.error('Error exporting credentials:', error);
      return [];
    }
  }

  /**
   * Guarda una credencial de vacunación
   * @param {Object} credentialData - Datos de la credencial
   */
  async saveVaccinationCredential(credentialData) {
    try {
      const credentialId = `vaccination_credential_${Date.now()}`;
      await Keychain.setInternetCredentials(
        credentialId,
        JSON.stringify(credentialData.credential),
        credentialData.jwt
      );
      return credentialId;
    } catch (error) {
      console.error('Error saving credential:', error);
      throw new Error('No se pudo guardar la credencial');
    }
  }
}

export default new DIDService();