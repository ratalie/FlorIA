import {BedrockRuntimeClient, InvokeModelCommand} from '@aws-sdk/client-bedrock-runtime';
import {fromEnv} from '@aws-sdk/credential-providers';

class BedrockService {
  constructor() {
    this.client = new BedrockRuntimeClient({
      region: process.env.AWS_REGION || 'us-east-1',
      credentials: fromEnv(),
    });
    this.modelId = process.env.BEDROCK_MODEL_ID || 'anthropic.claude-3-sonnet-20240229-v1:0';
  }

  /**
   * Genera recomendaciones personalizadas de vacunación HPV
   * @param {Object} userData - Datos del usuario
   * @param {Object} vaccinationHistory - Historial de vacunación
   * @returns {Promise<Object>} Recomendaciones personalizadas
   */
  async generatePersonalizedRecommendations(userData, vaccinationHistory) {
    try {
      const prompt = this.buildRecommendationPrompt(userData, vaccinationHistory);
      
      const command = new InvokeModelCommand({
        modelId: this.modelId,
        contentType: 'application/json',
        accept: 'application/json',
        body: JSON.stringify({
          anthropic_version: 'bedrock-2023-05-31',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ]
        })
      });

      const response = await this.client.send(command);
      const responseBody = JSON.parse(new TextDecoder().decode(response.body));
      
      return this.parseRecommendations(responseBody.content[0].text);
    } catch (error) {
      console.error('Error generating recommendations:', error);
      throw new Error('No se pudieron generar recomendaciones personalizadas');
    }
  }

  /**
   * Construye el prompt para recomendaciones personalizadas
   */
  buildRecommendationPrompt(userData, vaccinationHistory) {
    return `
Eres un asistente médico especializado en vacunación HPV. Genera recomendaciones personalizadas basadas en los siguientes datos:

DATOS DEL USUARIO:
- Edad: ${userData.age}
- Género: ${userData.gender}
- Ubicación: ${userData.location}
- Factores de riesgo: ${userData.riskFactors?.join(', ') || 'Ninguno'}
- Preferencias: ${userData.preferences || 'No especificadas'}

HISTORIAL DE VACUNACIÓN:
${vaccinationHistory.vaccines?.map(v => `- ${v.name}: ${v.date} (${v.status})`).join('\n') || 'Sin historial previo'}

INSTRUCCIONES:
1. Analiza la información médica y demográfica
2. Considera las guías de vacunación HPV actuales
3. Proporciona recomendaciones específicas y personalizadas
4. Incluye próximas dosis recomendadas si aplica
5. Sugiere centros de vacunación cercanos si es necesario
6. Responde en formato JSON con la siguiente estructura:

{
  "recommendations": [
    {
      "type": "vaccination",
      "priority": "high|medium|low",
      "title": "Título de la recomendación",
      "description": "Descripción detallada",
      "action": "Acción específica a tomar",
      "timeline": "Cuándo realizar la acción"
    }
  ],
  "nextAppointment": {
    "recommended": true/false,
    "timeframe": "Tiempo recomendado",
    "reason": "Razón para la cita"
  },
  "educationalContent": [
    {
      "topic": "Tema educativo",
      "content": "Contenido educativo personalizado"
    }
  ]
}
`;
  }

  /**
   * Parsea las recomendaciones del modelo
   */
  parseRecommendations(responseText) {
    try {
      // Extraer JSON del texto de respuesta
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      // Si no hay JSON válido, crear estructura básica
      return {
        recommendations: [
          {
            type: 'vaccination',
            priority: 'medium',
            title: 'Consulta médica recomendada',
            description: 'Se recomienda consultar con un profesional de la salud para evaluar su situación específica.',
            action: 'Agendar cita médica',
            timeline: 'En las próximas 2 semanas'
          }
        ],
        nextAppointment: {
          recommended: true,
          timeframe: '2-4 semanas',
          reason: 'Evaluación personalizada de vacunación HPV'
        },
        educationalContent: [
          {
            topic: 'Importancia de la vacunación HPV',
            content: 'La vacuna HPV es fundamental para prevenir ciertos tipos de cáncer.'
          }
        ]
      };
    } catch (error) {
      console.error('Error parsing recommendations:', error);
      throw new Error('Error procesando recomendaciones');
    }
  }

  /**
   * Analiza el riesgo del usuario basado en sus datos
   */
  async analyzeUserRisk(userData) {
    try {
      const prompt = `
Analiza el riesgo de HPV para el siguiente usuario y proporciona una evaluación:

DATOS:
- Edad: ${userData.age}
- Género: ${userData.gender}
- Factores de riesgo: ${userData.riskFactors?.join(', ') || 'Ninguno'}
- Historial familiar: ${userData.familyHistory || 'No especificado'}

Proporciona una evaluación de riesgo en formato JSON:
{
  "riskLevel": "low|medium|high",
  "factors": ["factor1", "factor2"],
  "recommendations": ["recomendación1", "recomendación2"]
}
`;

      const command = new InvokeModelCommand({
        modelId: this.modelId,
        contentType: 'application/json',
        accept: 'application/json',
        body: JSON.stringify({
          anthropic_version: 'bedrock-2023-05-31',
          max_tokens: 500,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ]
        })
      });

      const response = await this.client.send(command);
      const responseBody = JSON.parse(new TextDecoder().decode(response.body));
      
      return this.parseRiskAnalysis(responseBody.content[0].text);
    } catch (error) {
      console.error('Error analyzing user risk:', error);
      return {
        riskLevel: 'medium',
        factors: ['Evaluación pendiente'],
        recommendations: ['Consultar con profesional de la salud']
      };
    }
  }

  parseRiskAnalysis(responseText) {
    try {
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      return {
        riskLevel: 'medium',
        factors: ['Análisis no disponible'],
        recommendations: ['Consulta médica recomendada']
      };
    } catch (error) {
      return {
        riskLevel: 'medium',
        factors: ['Error en análisis'],
        recommendations: ['Consultar con profesional de la salud']
      };
    }
  }
}

export default new BedrockService();