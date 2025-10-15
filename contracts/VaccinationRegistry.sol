// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title VaccinationRegistry
 * @dev Contrato inteligente para el registro y trazabilidad de vacunas HPV
 * Permite registrar vacunaciones, verificar autenticidad y mantener historial
 */
contract VaccinationRegistry {
    
    struct VaccinationRecord {
        string vaccineHash;      // Hash de los datos de la vacuna
        string certificateHash;  // Hash del certificado médico
        uint256 timestamp;       // Timestamp de la vacunación
        bool verified;           // Estado de verificación
        address verifier;        // Dirección del verificador
    }
    
    struct HealthcareProvider {
        string name;
        string license;
        bool authorized;
        uint256 registrationDate;
    }
    
    // Mapeo de DID de usuario a sus registros de vacunación
    mapping(string => VaccinationRecord[]) public vaccinationHistory;
    
    // Mapeo de proveedores de salud autorizados
    mapping(address => HealthcareProvider) public healthcareProviders;
    
    // Mapeo de hashes de vacunas para evitar duplicados
    mapping(string => bool) public vaccineHashExists;
    
    // Eventos
    event VaccinationRecorded(
        string indexed userDID,
        string vaccineHash,
        string certificateHash,
        uint256 timestamp
    );
    
    event VaccinationVerified(
        string indexed userDID,
        string vaccineHash,
        address verifier
    );
    
    event ProviderRegistered(
        address indexed provider,
        string name,
        string license
    );
    
    // Modificadores
    modifier onlyAuthorizedProvider() {
        require(healthcareProviders[msg.sender].authorized, "No autorizado como proveedor de salud");
        _;
    }
    
    modifier validDID(string memory _userDID) {
        require(bytes(_userDID).length > 0, "DID invalido");
        _;
    }
    
    address public owner;
    
    constructor() {
        owner = msg.sender;
    }
    
    /**
     * @dev Registra un nuevo proveedor de salud
     * @param _provider Dirección del proveedor
     * @param _name Nombre del proveedor
     * @param _license Número de licencia
     */
    function registerHealthcareProvider(
        address _provider,
        string memory _name,
        string memory _license
    ) external {
        require(msg.sender == owner, "Solo el propietario puede registrar proveedores");
        require(_provider != address(0), "Direccion invalida");
        
        healthcareProviders[_provider] = HealthcareProvider({
            name: _name,
            license: _license,
            authorized: true,
            registrationDate: block.timestamp
        });
        
        emit ProviderRegistered(_provider, _name, _license);
    }
    
    /**
     * @dev Registra una nueva vacunación
     * @param _userDID DID del usuario vacunado
     * @param _vaccineHash Hash de los datos de la vacuna
     * @param _certificateHash Hash del certificado médico
     * @param _timestamp Timestamp de la vacunación
     */
    function recordVaccination(
        string memory _userDID,
        string memory _vaccineHash,
        string memory _certificateHash,
        uint256 _timestamp
    ) external onlyAuthorizedProvider validDID(_userDID) {
        require(bytes(_vaccineHash).length > 0, "Hash de vacuna requerido");
        require(bytes(_certificateHash).length > 0, "Hash de certificado requerido");
        require(_timestamp <= block.timestamp, "Timestamp invalido");
        require(!vaccineHashExists[_vaccineHash], "Vacuna ya registrada");
        
        // Crear nuevo registro
        VaccinationRecord memory newRecord = VaccinationRecord({
            vaccineHash: _vaccineHash,
            certificateHash: _certificateHash,
            timestamp: _timestamp,
            verified: false,
            verifier: address(0)
        });
        
        // Agregar al historial del usuario
        vaccinationHistory[_userDID].push(newRecord);
        
        // Marcar hash como existente
        vaccineHashExists[_vaccineHash] = true;
        
        emit VaccinationRecorded(_userDID, _vaccineHash, _certificateHash, _timestamp);
    }
    
    /**
     * @dev Verifica una vacunación específica
     * @param _userDID DID del usuario
     * @param _vaccineHash Hash de la vacuna a verificar
     */
    function verifyVaccination(
        string memory _userDID,
        string memory _vaccineHash
    ) external onlyAuthorizedProvider validDID(_userDID) {
        VaccinationRecord[] storage records = vaccinationHistory[_userDID];
        
        for (uint i = 0; i < records.length; i++) {
            if (keccak256(bytes(records[i].vaccineHash)) == keccak256(bytes(_vaccineHash))) {
                records[i].verified = true;
                records[i].verifier = msg.sender;
                
                emit VaccinationVerified(_userDID, _vaccineHash, msg.sender);
                return;
            }
        }
        
        revert("Vacuna no encontrada");
    }
    
    /**
     * @dev Obtiene el historial de vacunación de un usuario
     * @param _userDID DID del usuario
     * @return Array de registros de vacunación
     */
    function getVaccinationHistory(
        string memory _userDID
    ) external view validDID(_userDID) returns (VaccinationRecord[] memory) {
        return vaccinationHistory[_userDID];
    }
    
    /**
     * @dev Obtiene el número de vacunaciones de un usuario
     * @param _userDID DID del usuario
     * @return Número de vacunaciones
     */
    function getVaccinationCount(
        string memory _userDID
    ) external view validDID(_userDID) returns (uint256) {
        return vaccinationHistory[_userDID].length;
    }
    
    /**
     * @dev Verifica si una vacuna específica existe y está verificada
     * @param _userDID DID del usuario
     * @param _vaccineHash Hash de la vacuna
     * @return exists Si la vacuna existe
     * @return verified Si la vacuna está verificada
     */
    function checkVaccinationStatus(
        string memory _userDID,
        string memory _vaccineHash
    ) external view validDID(_userDID) returns (bool exists, bool verified) {
        VaccinationRecord[] memory records = vaccinationHistory[_userDID];
        
        for (uint i = 0; i < records.length; i++) {
            if (keccak256(bytes(records[i].vaccineHash)) == keccak256(bytes(_vaccineHash))) {
                return (true, records[i].verified);
            }
        }
        
        return (false, false);
    }
    
    /**
     * @dev Obtiene información de un proveedor de salud
     * @param _provider Dirección del proveedor
     * @return Información del proveedor
     */
    function getProviderInfo(
        address _provider
    ) external view returns (HealthcareProvider memory) {
        return healthcareProviders[_provider];
    }
    
    /**
     * @dev Revoca la autorización de un proveedor de salud
     * @param _provider Dirección del proveedor
     */
    function revokeProvider(address _provider) external {
        require(msg.sender == owner, "Solo el propietario puede revocar proveedores");
        require(healthcareProviders[_provider].authorized, "Proveedor no autorizado");
        
        healthcareProviders[_provider].authorized = false;
    }
    
    /**
     * @dev Transfiere la propiedad del contrato
     * @param _newOwner Nueva dirección del propietario
     */
    function transferOwnership(address _newOwner) external {
        require(msg.sender == owner, "Solo el propietario puede transferir");
        require(_newOwner != address(0), "Nueva direccion invalida");
        
        owner = _newOwner;
    }
}