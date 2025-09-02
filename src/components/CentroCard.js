import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Linking} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {colors} from '../utils/colors';

const CentroCard = ({centro, distancia}) => {
  const llamarCentro = () => {
    Linking.openURL(`tel:${centro.telefono}`);
  };

  const abrirDirecciones = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${centro.coordenadas.latitude},${centro.coordenadas.longitude}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.nombre}>{centro.nombre}</Text>
        {distancia && (
          <View style={styles.distanciaContainer}>
            <Icon name="location-on" size={14} color={colors.primary} />
            <Text style={styles.distancia}>{distancia.toFixed(1)} km</Text>
          </View>
        )}
      </View>

      <Text style={styles.direccion}>{centro.direccion}</Text>
      <Text style={styles.horarios}>{centro.horarios}</Text>

      <View style={styles.vacunasContainer}>
        <Text style={styles.vacunasLabel}>Vacunas disponibles:</Text>
        {centro.tipoVacuna.map((vacuna, index) => (
          <Text key={index} style={styles.vacuna}>• {vacuna}</Text>
        ))}
      </View>

      <View style={styles.edadContainer}>
        <Icon name="person" size={16} color={colors.secondary} />
        <Text style={styles.edadTexto}>
          Edades: {centro.edadMinima} - {centro.edadMaxima} años
        </Text>
      </View>

      <View style={styles.botonesContainer}>
        <TouchableOpacity style={styles.botonLlamar} onPress={llamarCentro}>
          <Icon name="phone" size={18} color={colors.white} />
          <Text style={styles.botonTexto}>Llamar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonDirecciones} onPress={abrirDirecciones}>
          <Icon name="directions" size={18} color={colors.white} />
          <Text style={styles.botonTexto}>Cómo llegar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    flex: 1,
  },
  distanciaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  distancia: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
    marginLeft: 4,
  },
  direccion: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 4,
  },
  horarios: {
    fontSize: 13,
    color: colors.textLight,
    marginBottom: 12,
  },
  vacunasContainer: {
    marginBottom: 10,
  },
  vacunasLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  vacuna: {
    fontSize: 12,
    color: colors.textLight,
    marginLeft: 8,
  },
  edadContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  edadTexto: {
    fontSize: 12,
    color: colors.secondary,
    marginLeft: 6,
    fontWeight: '500',
  },
  botonesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  botonLlamar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.success,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    flex: 0.48,
    justifyContent: 'center',
  },
  botonDirecciones: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    flex: 0.48,
    justifyContent: 'center',
  },
  botonTexto: {
    color: colors.white,
    fontSize: 13,
    fontWeight: 'bold',
    marginLeft: 6,
  },
});

export default CentroCard;