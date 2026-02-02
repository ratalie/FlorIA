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
graph LR
    A[Usuario] --> B[Bedrock IA]
    B --> C[Análisis de perfil]
    C --> D[Recomendaciones personalizadas]
```

### 2. Registro de Vacunación
```mermaid
graph LR
    A[Certificado médico] --> B[Hash criptográfico]
    B --> C[Blockchain]
    C --> D[Credencial W3C]
    D --> E[DID]
```

### 3. Verificación
```mermaid
graph LR
    A[Credencial] --> B[JWT verificación]
    B --> C[Blockchain lookup]
    C --> D[Estado verificado]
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

## 🗓️ Roadmap de Implementación (Año 1)

### Q1: Fundación y Desarrollo MVP
- **Milestone 1: Desarrollo MVP**
  - Definición de user journeys prioritarios y wireframes
  - Entrevistas de descubrimiento con usuarios (10-15 entrevistas)
  - Desarrollo de MVP funcional con React Native, Hasura, PostgreSQL
  - Integración de MapLibre + GraphHopper para geolocalización
  - Soporte multilingüe: Español, Quechua, Aymara, Inglés
  - APIs seguras con encriptación y auditoría completa
  - Framework de protección de datos personales y privacidad
  - Formalización de alianzas institucionales y educativas iniciales

- **Milestone 2: Geolocalización Verificada**
  - Mapeo de ≥50% de centros de vacunación HPV en Lima Metropolitana
  - Motor de geolocalización en tiempo real con filtros accesibles
  - Validación de precisión <1km de margen de error

**Entregables Q1:**
- MVP móvil con UI amigable para jóvenes, prototipo testeado
- APIs core, base de datos PostgreSQL con geolocalización
- Pipeline de autenticación y analytics

### Q2: Validación Centrada en el Usuario
- **Milestone 1: Co-creación y Construcción de Confianza**
  - Alianza formal con ≥1 organización reconocida trabajando con poblaciones vulnerables
  - ≥6 sesiones de co-creación con adolescentes (12-17 años) usando Design Thinking
  - ≥4 talleres con padres y cuidadores
  - Piloto controlado de usabilidad con adolescentes y padres
  - Validación de usabilidad, idioma y navegación

**Entregables Q2:**
- ≥1 MoU firmado con organización nacional
- Protocolos de salvaguarda y consentimiento aprobados
- MVP validado en condiciones controladas, sin escalamiento

### Q3: Piloto en Lima Norte
- **Milestone 1: Entrada al Mercado y Visibilidad Educativa**
  - Creación de canales oficiales de redes sociales de Floria
  - ≥3 webinars educativos abiertos
  - ≥12 publicaciones educativas alineadas con WHO/UNICEF

- **Milestone 2: Posicionamiento Ético y Preparación para Sostenibilidad**
  - Piloto de alcance digital no comercial en Lima Norte
  - ≥3,000 impresiones acumuladas, ≥500 clics/visitas
  - Introducción a través de ≥2 escuelas o socios comunitarios
  - ≥100 adolescentes y padres alcanzados

- **Milestone 3: Alianzas con DIRESAs y ONGs**
  - 3 MoUs firmados con DIRESAs
  - Coalición con 5 ONGs especializadas en salud adolescente

**Entregables Q3:**
- ≥3 MoUs con DIRESAs firmados
- Engagement con 5 ONGs especializadas
- Piloto digital no comercial lanzado

### Q4: Escalamiento y Características Educativas
- **Milestone 1: Preparación de IA Segura**
  - Evaluación baseline de LLM (≥80% precisión semántica, <5% alucinaciones)
  - Implementación de guardrails de seguridad para menores
  - 100% de prompts inseguros correctamente deflectados

- **Milestone 2: Despliegue de Chatbot**
  - Sistema RAG con fuentes aprobadas por MoH/WHO
  - ≥90% de respuestas con citación correcta de fuentes
  - Despliegue controlado: ≥1,000 conversaciones, ≥70% satisfacción
  - Módulo de engagement para padres con opciones visuales y de voz

**Entregables Q4:**
- LLM validado con métricas documentadas
- Gobernanza de IA alineada con UNICEF implementada
- Chatbot educativo desplegado (≥20K interacciones)
- Dashboards de salud pública usados por ≥5 ONGs

## 🆕 Nuevas Características del Producto (Año 1)

### Características Core
- ✅ **Motor de Geolocalización (v1)** - Mapeo en tiempo real de centros de vacunación
- ✅ **Prototipo UI Multilingüe** - Español, Quechua, Aymara, Inglés
- ✅ **Capa de Diseño Amigable para Adolescentes** - UX validada con jóvenes
- ✅ **Sincronización de Datos en Tiempo Real** - Actualización continua de información
- ✅ **Chatbot Educativo** - Asistente con IA para consultas sobre HPV
- ✅ **Módulo de Engagement para Padres** - Herramientas específicas para cuidadores
- ✅ **Integración de Redes Sociales** - Solo uso educativo, sin fines comerciales
- ✅ **Elementos UX Motivacionales** - Diseño que fomenta la adherencia

### Características de Seguridad y Cumplimiento
- ✅ **Preparación API Compatible con FHIR** - Uso exploratorio para interoperabilidad
- ✅ **Módulo de Gestión de Consentimiento** - Consentimiento y asentimiento estructurado
- ✅ **Versionado de Contenido y Auditoría** - Trazabilidad completa de cambios
- ✅ **Modo Offline/Baja Conectividad** - Solo lectura para áreas con conectividad limitada
- ✅ **Herramienta de Retroalimentación y Reporte** - Canal directo con usuarios

## 🔓 Componentes Open Source Generados

### Infraestructura y Backend
- **Capa API de Geolocalización** - Módulo open-source con PostGIS/Leaflet para mapeo de centros
- **Esquema de Base de Datos de Vacunación HPV** - Schema PostgreSQL estandarizado
- **Gateway API Compatible con FHIR** - Middleware para integración con sistemas MoH (exploratorio)

### Frontend y UX
- **Plantillas UI Multilingües** - Templates React/Next.js (Español, Quechua, Aymara, Portugués, Inglés)
- **Biblioteca UX Amigable para Adolescentes** - Componentes Figma + React para navegación de salud juvenil
- **Toolkit de Engagement para Padres** - Biblioteca de contenido + widgets UI para cuidadores

### IA y Educación
- **Framework de Chatbot Educativo** - Pipeline NLP open-source usando Rasa/Haystack, entrenado en FAQs HPV/salud
- **Repositorio de Contenido Abierto** - Contenido multilingüe de concientización HPV bajo licencia Creative Commons

### Monitoreo y Analytics
- **Dashboard de Datos de Salud** - Visualización open-source en Superset/Metabase para seguimiento de vacunación
- **Repositorio de Seguimiento de Impacto** - Scripts Python/R para analytics de adopción de vacunación
- **Módulo de Retroalimentación Comunitaria** - Sistema open-source de encuestas/polling con exportación CSV/JSON

## 🤝 Alianzas Estratégicas

### Institucionales
- **DIRESAs (Direcciones Regionales de Salud)** - 3 MoUs para validación de datos y alcance adaptado culturalmente
- **Ministerio de Salud (MoH)** - Integración de APIs y alineación con políticas nacionales
- **UNICEF** - Gobernanza de contenido y salvaguarda infantil

### Organizaciones de la Sociedad Civil
- **5 ONGs especializadas** en salud adolescente, equidad de género y derechos indígenas
- **Organizaciones comunitarias** trabajando con poblaciones vulnerables y migrantes

### Educativas
- **Escuelas públicas en Lima Norte** - Piloto controlado y validación con usuarios reales
- **Instituciones educativas** - Canales de introducción confiables para adolescentes y padres

## 📄 Licencia

Este proyecto está bajo la **Licencia MIT** - ver [LICENSE](LICENSE) para detalles.

### Disclaimer Médico
⚠️ Esta aplicación proporciona información educativa y herramientas de seguimiento. **NO reemplaza el consejo médico profesional**. Siempre consulta con profesionales de la salud para decisiones médicas.

## 🐛 Reporte de Issues

Para reportar problemas técnicos o sugerir mejoras, por favor utiliza:
- [GitHub Issues](https://github.com/tu-usuario/hpv-vacunacion-app/issues)

---

**Desarrollado con ❤️ para mejorar la salud pública**

*Combinando IA, Blockchain e Identidad Descentralizada para un futuro más saludable* 🌟