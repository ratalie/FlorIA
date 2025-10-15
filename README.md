# HPV Vacunación App 💉🔗

Una aplicación móvil React Native avanzada que combina IA, blockchain y identidad descentralizada para proporcionar recomendaciones personalizadas de vacunación HPV y trazabilidad completa de vacunas.

## 🚀 Características Principales

### 🤖 IA y Recomendaciones Personalizadas
- **Amazon Bedrock Integration**: Recomendaciones personalizadas basadas en perfil del usuario
- **Análisis de Riesgo**: Evaluación inteligente de factores de riesgo HPV
- **Contenido Educativo Adaptativo**: Información personalizada según edad y perfil

### 🔗 Blockchain y Trazabilidad
- **Registro Inmutable**: Todas las vacunaciones se registran en blockchain (Polygon/Ethereum)
- **Verificación Criptográfica**: Validación de autenticidad de certificados
- **Historial Transparente**: Trazabilidad completa y verificable

### 🆔 Identidad Descentralizada (DID)
- **Credenciales W3C**: Certificados de vacunación en formato estándar W3C
- **JWT Firmados**: Tokens seguros para verificación
- **Presentaciones Verificables**: Comparte credenciales de forma segura

### 📱 Funcionalidades Móviles
- **Mapa de Centros**: Encuentra centros de vacunación HPV cercanos
- **Subida de Certificados**: Digitaliza y registra certificados médicos
- **Recordatorios Inteligentes**: Notificaciones basadas en recomendaciones de IA
- **Chatbot Avanzado**: Asistente con conocimiento médico actualizado

## 📱 Pantallas de la Aplicación

1. **Mapa** - Localiza centros de vacunación cercanos
2. **Educación** - Información sobre HPV y vacunas
3. **Recordatorios** - Gestión de citas y notificaciones
4. **Chatbot** - Asistente virtual para consultas
5. **Trazabilidad** - Gestión de vacunas y credenciales verificables

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js (v18 o superior)
- React Native CLI
- Android Studio (para Android)
- Xcode (para iOS)
- Python 3.8+ (para uv/uvx)

### Instalación Completa

1. **Clona el repositorio:**
```bash
git clone https://github.com/tu-usuario/hpv-vacunacion-app.git
cd hpv-vacunacion-app
```

2. **Instala dependencias:**
```bash
npm install
```

3. **Configura variables de entorno:**
```bash
cp .env.example .env
# Edita .env con tus credenciales
```

4. **Instala uv para Amazon Bedrock:**
```bash
# macOS/Linux
curl -LsSf https://astral.sh/uv/install.sh | sh

# Windows
powershell -c "irm https://astral.sh/uv/install.ps1 | iex"
```

5. **Compila contratos inteligentes:**
```bash
npm run compile
```

6. **Deploy del contrato (testnet):**
```bash
npm run deploy:mumbai
```

7. **Para iOS, instala pods:**
```bash
cd ios && pod install && cd ..
```

8. **Ejecuta la aplicación:**

Para Android:
```bash
npm run android
```

Para iOS:
```bash
npm run ios
```

## 🏗️ Arquitectura del Proyecto

```
├── src/
│   ├── components/          # Componentes reutilizables
│   ├── screens/            # Pantallas de la aplicación
│   │   ├── MapaScreen.js
│   │   ├── EducacionScreen.js
│   │   ├── RecordatoriosScreen.js
│   │   ├── ChatbotScreen.js
│   │   └── VaccinationTrackingScreen.js  # Nueva: Trazabilidad
│   ├── services/           # Servicios principales
│   │   ├── BedrockService.js              # Amazon Bedrock IA
│   │   ├── BlockchainService.js           # Interacción blockchain
│   │   ├── DIDService.js                  # Identidad descentralizada
│   │   ├── VaccineTraceabilityService.js  # Servicio principal
│   │   └── NotificationService.js
│   ├── utils/              # Utilidades y helpers
│   ├── data/               # Datos estáticos
│   └── assets/             # Recursos multimedia
├── contracts/              # Contratos inteligentes
│   └── VaccinationRegistry.sol
├── scripts/               # Scripts de deployment
│   └── deploy.js
├── test/                  # Tests de contratos
│   └── VaccinationRegistry.test.js
└── hardhat.config.js      # Configuración blockchain
```

## 🔧 Configuración Detallada

### Variables de Entorno Requeridas

```bash
# Google Maps
GOOGLE_MAPS_API_KEY=tu_google_maps_api_key

# Amazon Bedrock (IA)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=tu_access_key
AWS_SECRET_ACCESS_KEY=tu_secret_key
BEDROCK_MODEL_ID=anthropic.claude-3-sonnet-20240229-v1:0

# Blockchain (Polygon recomendado)
ETHEREUM_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=tu_private_key_para_transacciones
CONTRACT_ADDRESS=direccion_del_contrato_desplegado

# DID (Identidad Descentralizada)
DID_REGISTRY_ADDRESS=direccion_del_registro_did
DID_RESOLVER_URL=https://resolver.identity.foundation
```

### Permisos de la Aplicación

- **Ubicación**: Centros de vacunación cercanos
- **Notificaciones**: Recordatorios inteligentes
- **Cámara**: Captura de certificados
- **Almacenamiento**: Credenciales locales seguras
- **Internet**: Servicios blockchain y IA

### Configuración de AWS Bedrock

1. **Crear cuenta AWS y configurar IAM:**
```bash
# Políticas necesarias:
- bedrock:InvokeModel
- bedrock:GetModel
```

2. **Solicitar acceso a modelos:**
   - Anthropic Claude 3 Sonnet
   - Amazon Titan (opcional)

### Configuración Blockchain

1. **Para desarrollo (Mumbai Testnet):**
```bash
# Obtener MATIC de testnet
https://faucet.polygon.technology/

# Configurar MetaMask
Network: Mumbai Testnet
RPC: https://rpc-mumbai.maticvigil.com
Chain ID: 80001
```

2. **Para producción (Polygon Mainnet):**
```bash
# Comprar MATIC para gas fees
# Configurar RPC de producción
```

## 🔄 Flujo de Trazabilidad de Vacunas

### 1. Recomendación Personalizada
```mermaid
Usuario → Bedrock IA → Análisis de perfil → Recomendaciones personalizadas
```

### 2. Registro de Vacunación
```mermaid
Certificado médico → Hash criptográfico → Blockchain → Credencial W3C → DID
```

### 3. Verificación
```mermaid
Credencial → JWT verificación → Blockchain lookup → Estado verificado
```

## 🤖 Integración con Amazon Bedrock

### Funcionalidades de IA:
- **Análisis de Riesgo**: Evaluación personalizada basada en edad, género, historial
- **Recomendaciones**: Sugerencias de vacunación adaptadas al perfil
- **Contenido Educativo**: Información personalizada sobre HPV
- **Predicción de Adherencia**: Análisis de probabilidad de completar serie

### Ejemplo de Recomendación:
```json
{
  "recommendations": [
    {
      "type": "vaccination",
      "priority": "high",
      "title": "Primera dosis HPV recomendada",
      "description": "Basado en tu edad (16 años) y perfil de riesgo...",
      "timeline": "En las próximas 2 semanas"
    }
  ]
}
```

## 🔗 Blockchain y Contratos Inteligentes

### Contrato VaccinationRegistry.sol

**Funciones principales:**
- `recordVaccination()`: Registra nueva vacunación
- `verifyVaccination()`: Verifica autenticidad
- `getVaccinationHistory()`: Obtiene historial completo
- `registerHealthcareProvider()`: Registra proveedores autorizados

### Características de Seguridad:
- ✅ Control de acceso por roles
- ✅ Prevención de duplicados
- ✅ Inmutabilidad de registros
- ✅ Verificación criptográfica
- ✅ Trazabilidad completa

## 🆔 Credenciales Verificables W3C

### Formato de Credencial:
```json
{
  "@context": [
    "https://www.w3.org/2018/credentials/v1",
    "https://w3id.org/vaccination/v1"
  ],
  "type": ["VerifiableCredential", "VaccinationCredential"],
  "issuer": "did:ethr:healthcare_provider",
  "credentialSubject": {
    "id": "did:ethr:user",
    "vaccinationEvent": {
      "vaccine": "HPV Gardasil 9",
      "date": "2024-01-15",
      "provider": "Hospital General"
    }
  }
}
```

## 🧪 Testing y Desarrollo

### Tests de Contratos Inteligentes
```bash
# Ejecutar tests
npm run test:contracts

# Cobertura de tests
npx hardhat coverage
```

### Red Local de Desarrollo
```bash
# Iniciar nodo local
npm run node

# Deploy en local
npm run deploy:local
```

### Comandos Útiles
```bash
# Compilar contratos
npm run compile

# Deploy en diferentes redes
npm run deploy:mumbai    # Testnet
npm run deploy:polygon   # Mainnet

# Verificar contrato en Etherscan
npx hardhat verify --network mumbai DEPLOYED_CONTRACT_ADDRESS
```

## 🎨 Personalización y Temas

### Colores del Sistema
```javascript
// src/utils/colors.js
{
  primary: '#2E86AB',      // Azul médico
  secondary: '#A23B72',    // Rosa HPV awareness  
  success: '#F18F01',      // Naranja cálido
  background: '#F5F5F5',   // Gris claro
  blockchain: '#8B5CF6',   // Púrpura blockchain
  ai: '#10B981'           // Verde IA
}
```

## 🚀 Roadmap y Funcionalidades Futuras

### Fase 1 (Actual) ✅
- ✅ Recomendaciones personalizadas con IA
- ✅ Trazabilidad blockchain
- ✅ Credenciales W3C/DID
- ✅ Subida de certificados

### Fase 2 (Próxima)
- 🔄 Integración con sistemas de salud nacionales
- 🔄 Notificaciones push inteligentes
- 🔄 Dashboard para proveedores de salud
- 🔄 Análisis predictivo de brotes

### Fase 3 (Futuro)
- 📋 Interoperabilidad internacional
- 📋 IA para detección de certificados falsos
- 📋 Marketplace de servicios de salud
- 📋 Gamificación de adherencia

## 🔒 Seguridad y Privacidad

### Medidas de Seguridad:
- 🔐 **Encriptación end-to-end** de datos médicos
- 🔐 **Almacenamiento seguro** con React Native Keychain
- 🔐 **Verificación criptográfica** de certificados
- 🔐 **Control de acceso** basado en roles blockchain
- 🔐 **Auditoría completa** de transacciones

### Cumplimiento Normativo:
- ✅ GDPR (Europa)
- ✅ HIPAA (Estados Unidos)
- ✅ LGPD (Brasil)
- ✅ Ley de Protección de Datos (México)

## 🤝 Contribuir al Proyecto

### Para Desarrolladores:
```bash
# 1. Fork y clona
git clone https://github.com/tu-usuario/hpv-vacunacion-app.git

# 2. Instala dependencias
npm install

# 3. Crea rama feature
git checkout -b feature/nueva-funcionalidad

# 4. Desarrolla y testea
npm run test:contracts
npm run test

# 5. Commit y push
git commit -m "feat: nueva funcionalidad increíble"
git push origin feature/nueva-funcionalidad
```

### Para Proveedores de Salud:
- Contacta para integración de sistemas
- Solicita acceso a dashboard médico
- Participa en programa piloto

## 📊 Métricas y Analytics

### KPIs Principales:
- Tasa de adopción de vacunación
- Tiempo promedio entre recomendación y vacunación
- Precisión de recomendaciones de IA
- Verificaciones exitosas en blockchain

## 🌍 Impacto Social

### Objetivos de Salud Pública:
- **Aumentar cobertura** de vacunación HPV
- **Reducir desigualdades** en acceso a vacunas
- **Mejorar educación** sobre prevención de cáncer
- **Facilitar seguimiento** epidemiológico

## 📄 Licencia y Legal

Este proyecto está bajo la **Licencia MIT** - ver [LICENSE](LICENSE) para detalles.

### Disclaimer Médico:
⚠️ Esta aplicación proporciona información educativa y herramientas de seguimiento. **NO reemplaza el consejo médico profesional**. Siempre consulta con profesionales de la salud para decisiones médicas.

## 📞 Contacto y Soporte

### Soporte Técnico:
- 📧 **Email**: soporte@hpvapp.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/tu-usuario/hpv-vacunacion-app/issues)
- 💬 **Discord**: [Comunidad HPV App](https://discord.gg/hpvapp)

### Colaboraciones:
- 🏥 **Hospitales**: partnerships@hpvapp.com
- 🎓 **Investigación**: research@hpvapp.com
- 🏛️ **Gobierno**: government@hpvapp.com

---

**Desarrollado con ❤️ para mejorar la salud pública mundial**

*Combinando IA, Blockchain e Identidad Descentralizada para un futuro más saludable* 🌟