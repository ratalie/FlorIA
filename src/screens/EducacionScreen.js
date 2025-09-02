import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {contenidoEducativo} from '../data/contenidoEducativo';
import {colors} from '../utils/colors';

const EducacionScreen = () => {
  const [audienciaSeleccionada, setAudienciaSeleccionada] = useState('padres');
  const [expandido, setExpandido] = useState({});

  const toggleExpansion = id => {
    setExpandido(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderContenido = () => {
    const contenido = contenidoEducativo[audienciaSeleccionada];
    return contenido.map(item => (
      <TouchableOpacity
        key={item.id}
        style={styles.tarjeta}
        onPress={() => toggleExpansion(item.id)}>
        <View style={styles.tarjetaHeader}>
          <Text style={styles.tarjetaTitulo}>{item.titulo}</Text>
          <Icon
            name={expandido[item.id] ? 'expand-less' : 'expand-more'}
            size={24}
            color={colors.primary}
          />
        </View>
        <Text style={styles.categoria}>{item.categoria}</Text>
        {expandido[item.id] && (
          <Animated.View style={styles.contenidoExpandido}>
            <Text style={styles.contenidoTexto}>{item.contenido}</Text>
          </Animated.View>
        )}
      </TouchableOpacity>
    ));
  };

  const renderPreguntas = () => {
    return contenidoEducativo.preguntas.map((item, index) => (
      <TouchableOpacity
        key={index}
        style={styles.preguntaTarjeta}
        onPress={() => toggleExpansion(`pregunta_${index}`)}>
        <View style={styles.preguntaHeader}>
          <Text style={styles.preguntaTexto}>{item.pregunta}</Text>
          <Icon
            name={expandido[`pregunta_${index}`] ? 'expand-less' : 'expand-more'}
            size={20}
            color={colors.secondary}
          />
        </View>
        {expandido[`pregunta_${index}`] && (
          <Text style={styles.respuestaTexto}>{item.respuesta}</Text>
        )}
      </TouchableOpacity>
    ));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Información sobre HPV</Text>
        <Text style={styles.subtitulo}>
          Aprende todo lo que necesitas saber sobre la vacuna HPV
        </Text>
      </View>

      <View style={styles.selectorAudiencia}>
        <TouchableOpacity
          style={[
            styles.botonAudiencia,
            audienciaSeleccionada === 'padres' && styles.botonActivo,
          ]}
          onPress={() => setAudienciaSeleccionada('padres')}>
          <Icon name="family-restroom" size={20} color={
            audienciaSeleccionada === 'padres' ? colors.white : colors.primary
          } />
          <Text
            style={[
              styles.textoBotonAudiencia,
              audienciaSeleccionada === 'padres' && styles.textoBotonActivo,
            ]}>
            Para Padres
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botonAudiencia,
            audienciaSeleccionada === 'adolescentes' && styles.botonActivo,
          ]}
          onPress={() => setAudienciaSeleccionada('adolescentes')}>
          <Icon name="school" size={20} color={
            audienciaSeleccionada === 'adolescentes' ? colors.white : colors.primary
          } />
          <Text
            style={[
              styles.textoBotonAudiencia,
              audienciaSeleccionada === 'adolescentes' && styles.textoBotonActivo,
            ]}>
            Para Adolescentes
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contenidoContainer}>
        {renderContenido()}
      </View>

      <View style={styles.seccionPreguntas}>
        <Text style={styles.tituloSeccion}>Preguntas Frecuentes</Text>
        {renderPreguntas()}
      </View>

      <View style={styles.contactoEmergencia}>
        <Icon name="local-hospital" size={24} color={colors.danger} />
        <Text style={styles.textoEmergencia}>
          Recuerda: Esta información es educativa. Siempre consulta con un profesional de la salud.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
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
    marginBottom: 5,
  },
  subtitulo: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.9,
  },
  selectorAudiencia: {
    flexDirection: 'row',
    margin: 15,
    backgroundColor: colors.white,
    borderRadius: 25,
    padding: 5,
    elevation: 2,
  },
  botonAudiencia: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  botonActivo: {
    backgroundColor: colors.primary,
  },
  textoBotonAudiencia: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
  textoBotonActivo: {
    color: colors.white,
  },
  contenidoContainer: {
    padding: 15,
  },
  tarjeta: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  tarjetaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tarjetaTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    flex: 1,
  },
  categoria: {
    fontSize: 12,
    color: colors.secondary,
    fontWeight: '600',
    marginTop: 5,
    marginBottom: 10,
  },
  contenidoExpandido: {
    marginTop: 10,
  },
  contenidoTexto: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  seccionPreguntas: {
    padding: 15,
    paddingTop: 0,
  },
  tituloSeccion: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
  },
  preguntaTarjeta: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
  },
  preguntaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  preguntaTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  respuestaTexto: {
    fontSize: 13,
    color: colors.textLight,
    marginTop: 8,
    lineHeight: 18,
  },
  contactoEmergencia: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    margin: 15,
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  textoEmergencia: {
    flex: 1,
    marginLeft: 10,
    fontSize: 12,
    color: colors.text,
    fontStyle: 'italic',
  },
});

export default EducacionScreen;