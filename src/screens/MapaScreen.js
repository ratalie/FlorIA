import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Text,
  TouchableOpacity,
  Linking,
} from 'react-native';
import MapView, {Marker, Callout} from 'react-native-maps';
import Geolocation from 'react-native-geolocation-service';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {centrosVacunacion} from '../data/centrosVacunacion';
import {colors} from '../utils/colors';

const MapaScreen = () => {
  const [ubicacionUsuario, setUbicacionUsuario] = useState(null);
  const [region, setRegion] = useState({
    latitude: -34.6037,
    longitude: -58.3816,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  useEffect(() => {
    obtenerUbicacion();
  }, []);

  const obtenerUbicacion = () => {
    Geolocation.getCurrentPosition(
      position => {
        const {latitude, longitude} = position.coords;
        setUbicacionUsuario({latitude, longitude});
        setRegion({
          latitude,
          longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
      },
      error => {
        Alert.alert(
          'Error de ubicación',
          'No se pudo obtener tu ubicación. Mostrando centros en Buenos Aires.',
        );
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };

  const llamarCentro = telefono => {
    Linking.openURL(`tel:${telefono}`);
  };

  const abrirDirecciones = (lat, lng, nombre) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${nombre}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <MapView style={styles.mapa} region={region} showsUserLocation={true}>
        {ubicacionUsuario && (
          <Marker
            coordinate={ubicacionUsuario}
            title="Tu ubicación"
            pinColor={colors.accent}
          />
        )}
        
        {centrosVacunacion.map(centro => (
          <Marker
            key={centro.id}
            coordinate={centro.coordenadas}
            pinColor={colors.primary}>
            <Callout style={styles.callout}>
              <View style={styles.calloutContainer}>
                <Text style={styles.calloutTitulo}>{centro.nombre}</Text>
                <Text style={styles.calloutDireccion}>{centro.direccion}</Text>
                <Text style={styles.calloutHorarios}>{centro.horarios}</Text>
                
                <View style={styles.vacunasContainer}>
                  <Text style={styles.vacunasLabel}>Vacunas disponibles:</Text>
                  {centro.tipoVacuna.map((vacuna, index) => (
                    <Text key={index} style={styles.vacunaTipo}>• {vacuna}</Text>
                  ))}
                </View>

                <View style={styles.botonesContainer}>
                  <TouchableOpacity
                    style={[styles.boton, styles.botonLlamar]}
                    onPress={() => llamarCentro(centro.telefono)}>
                    <Icon name="phone" size={16} color={colors.white} />
                    <Text style={styles.botonTexto}>Llamar</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={[styles.boton, styles.botonDirecciones]}
                    onPress={() =>
                      abrirDirecciones(
                        centro.coordenadas.latitude,
                        centro.coordenadas.longitude,
                        centro.nombre,
                      )
                    }>
                    <Icon name="directions" size={16} color={colors.white} />
                    <Text style={styles.botonTexto}>Ir</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      <TouchableOpacity
        style={styles.botonUbicacion}
        onPress={obtenerUbicacion}>
        <Icon name="my-location" size={24} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapa: {
    flex: 1,
  },
  callout: {
    width: 280,
  },
  calloutContainer: {
    padding: 10,
  },
  calloutTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },
  calloutDireccion: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 5,
  },
  calloutHorarios: {
    fontSize: 12,
    color: colors.textLight,
    marginBottom: 10,
  },
  vacunasContainer: {
    marginBottom: 10,
  },
  vacunasLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 3,
  },
  vacunaTipo: {
    fontSize: 11,
    color: colors.textLight,
  },
  botonesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    flex: 0.48,
    justifyContent: 'center',
  },
  botonLlamar: {
    backgroundColor: colors.success,
  },
  botonDirecciones: {
    backgroundColor: colors.primary,
  },
  botonTexto: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  botonUbicacion: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 25,
    elevation: 5,
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});

export default MapaScreen;