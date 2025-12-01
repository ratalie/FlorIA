import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {colors} from '../utils/colors';

const ChatbotScreen = () => {
  const [mensajes, setMensajes] = useState([
    {
      id: 1,
      texto: '¡Hola! Soy tu asistente virtual para consultas sobre HPV. ¿En qué puedo ayudarte hoy?',
      esBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputTexto, setInputTexto] = useState('');
  const [escribiendo, setEscribiendo] = useState(false);
  const scrollViewRef = useRef();

  const respuestasBot = {
    'hola': '¡Hola! ¿Cómo puedo ayudarte con información sobre HPV?',
    'que es hpv': 'El HPV (Virus del Papiloma Humano) es una infección viral muy común que se transmite principalmente por contacto sexual. Puede causar verrugas genitales y algunos tipos de cáncer.',
    'vacuna': 'La vacuna HPV protege contra los tipos más peligrosos del virus. Se recomienda entre los 11-12 años, pero puede administrarse hasta los 26 años (y en algunos casos hasta los 45).',
    'efectos secundarios': 'Los efectos secundarios más comunes son dolor, enrojecimiento o hinchazón en el brazo. Son leves y temporales. Los efectos graves son extremadamente raros.',
    'dosis': 'Si te vacunas antes de los 15 años, necesitas 2 dosis con 6-12 meses de diferencia. Después de los 15 años, son 3 dosis.',
    'gratuita': 'En Argentina, la vacuna HPV está incluida en el Calendario Nacional de Vacunación y es gratuita para niñas y niños de 11 años.',
    'varones': 'Sí, los varones también deben vacunarse. Pueden contraer HPV y desarrollar cánceres relacionados. La vacuna los protege a ellos y a sus futuras parejas.',
    'embarazo': 'No se recomienda la vacuna durante el embarazo, pero si quedas embarazada después de iniciar la serie, puedes completarla después del parto.',
    'centros': 'Puedes encontrar centros de vacunación cercanos en la pestaña "Mapa" de esta aplicación. Allí verás ubicaciones, horarios y contactos.',
    'cita': 'Para programar una cita, puedes llamar directamente a los centros desde el mapa o usar la sección "Recordatorios" para organizar tus citas.',
  };

  const preguntasSugeridas = [
    '¿Qué es el HPV?',
    '¿Cuántas dosis necesito?',
    '¿La vacuna es gratuita?',
    '¿Los varones también se vacunan?',
    '¿Dónde puedo vacunarme?',
    '¿Cuáles son los efectos secundarios?',
  ];

  useEffect(() => {
    scrollToBottom();
  }, [mensajes]);

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({animated: true});
    }, 100);
  };

  const enviarMensaje = () => {
    if (!inputTexto.trim()) return;

    const nuevoMensaje = {
      id: Date.now(),
      texto: inputTexto,
      esBot: false,
      timestamp: new Date(),
    };

    setMensajes(prev => [...prev, nuevoMensaje]);
    setInputTexto('');
    setEscribiendo(true);

    // Simular respuesta del bot
    setTimeout(() => {
      const respuesta = obtenerRespuestaBot(inputTexto.toLowerCase());
      const mensajeBot = {
        id: Date.now() + 1,
        texto: respuesta,
        esBot: true,
        timestamp: new Date(),
      };
      setMensajes(prev => [...prev, mensajeBot]);
      setEscribiendo(false);
    }, 1500);
  };

  const obtenerRespuestaBot = (texto) => {
    // Buscar palabras clave en el texto
    for (const [clave, respuesta] of Object.entries(respuestasBot)) {
      if (texto.includes(clave)) {
        return respuesta;
      }
    }

    // Respuesta por defecto
    return 'Entiendo tu consulta. Te recomiendo revisar la sección "Educación" para más información detallada, o contactar directamente con un centro de salud desde el mapa. ¿Hay algo específico sobre HPV que te gustaría saber?';
  };

  const enviarPreguntaSugerida = (pregunta) => {
    setInputTexto(pregunta);
  };

  const formatearHora = (timestamp) => {
    return timestamp.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderMensaje = (mensaje) => (
    <View
      key={mensaje.id}
      style={[
        styles.mensajeContainer,
        mensaje.esBot ? styles.mensajeBot : styles.mensajeUsuario,
      ]}>
      {mensaje.esBot && (
        <View style={styles.avatarBot}>
          <Icon name="smart-toy" size={20} color={colors.white} />
        </View>
      )}
      
      <View
        style={[
          styles.mensajeBurbuja,
          mensaje.esBot ? styles.burbujaBot : styles.burbujaUsuario,
        ]}>
        <Text
          style={[
            styles.mensajeTexto,
            mensaje.esBot ? styles.textoBot : styles.textoUsuario,
          ]}>
          {mensaje.texto}
        </Text>
        <Text
          style={[
            styles.mensajeHora,
            mensaje.esBot ? styles.horaBot : styles.horaUsuario,
          ]}>
          {formatearHora(mensaje.timestamp)}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.botAvatar}>
            <Icon name="smart-toy" size={24} color={colors.white} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Asistente FlorIA</Text>
            <Text style={styles.headerSubtitle}>Consultas sobre HPV</Text>
          </View>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        
        <ScrollView
          ref={scrollViewRef}
          style={styles.mensajesContainer}
          contentContainerStyle={styles.mensajesContent}>
        
        {mensajes.map(renderMensaje)}
        
        {escribiendo && (
          <View style={[styles.mensajeContainer, styles.mensajeBot]}>
            <View style={styles.avatarBot}>
              <Icon name="smart-toy" size={20} color={colors.white} />
            </View>
            <View style={[styles.mensajeBurbuja, styles.burbujaBot]}>
              <View style={styles.escribiendoContainer}>
                <View style={styles.puntito} />
                <View style={styles.puntito} />
                <View style={styles.puntito} />
              </View>
            </View>
          </View>
        )}
        </ScrollView>

        {mensajes.length === 1 && (
          <View style={styles.preguntasSugeridasContainer}>
            <Text style={styles.preguntasSugeridasTitulo}>
              Preguntas frecuentes:
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {preguntasSugeridas.map((pregunta, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.preguntaSugerida}
                  onPress={() => enviarPreguntaSugerida(pregunta)}>
                  <Text style={styles.preguntaSugeridaTexto}>{pregunta}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Escribe tu pregunta sobre HPV..."
            placeholderTextColor={colors.gray}
            value={inputTexto}
            onChangeText={setInputTexto}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[
              styles.botonEnviar,
              !inputTexto.trim() && styles.botonEnviarDeshabilitado,
            ]}
            onPress={enviarMensaje}
            disabled={!inputTexto.trim()}>
            <Icon
              name="send"
              size={20}
              color={inputTexto.trim() ? colors.white : colors.gray}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 8,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  botAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: 2,
  },
  chatContainer: {
    flex: 1,
  },
  mensajesContainer: {
    flex: 1,
  },
  mensajesContent: {
    padding: 15,
    paddingBottom: 20,
  },
  mensajeContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    alignItems: 'flex-end',
  },
  mensajeBot: {
    justifyContent: 'flex-start',
  },
  mensajeUsuario: {
    justifyContent: 'flex-end',
  },
  avatarBot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  mensajeBurbuja: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 18,
  },
  burbujaBot: {
    backgroundColor: colors.white,
    borderBottomLeftRadius: 4,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  burbujaUsuario: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
    alignSelf: 'flex-end',
  },
  mensajeTexto: {
    fontSize: 16,
    lineHeight: 20,
  },
  textoBot: {
    color: colors.text,
  },
  textoUsuario: {
    color: colors.white,
  },
  mensajeHora: {
    fontSize: 11,
    marginTop: 4,
  },
  horaBot: {
    color: colors.textLight,
  },
  horaUsuario: {
    color: colors.white,
    opacity: 0.8,
  },
  escribiendoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  puntito: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginHorizontal: 2,
    opacity: 0.6,
  },
  preguntasSugeridasContainer: {
    padding: 15,
    paddingTop: 0,
  },
  preguntasSugeridasTitulo: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 10,
  },
  preguntaSugerida: {
    backgroundColor: colors.white,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  preguntaSugeridaTexto: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 15,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    maxHeight: 100,
    marginRight: 10,
  },
  botonEnviar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botonEnviarDeshabilitado: {
    backgroundColor: colors.lightGray,
  },
});

export default ChatbotScreen;