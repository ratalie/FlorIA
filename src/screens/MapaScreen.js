import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Text,
  TouchableOpacity,
  Linking,
  SafeAreaView,
  TextInput,
} from 'react-native';
import MapView, {Marker, Callout} from 'react-native-maps';
import Geolocation from 'react-native-geolocation-service';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {centrosVacunacion} from '../data/centrosVacunacion';
import {colors} from '../utils/colors';

const MapaScreen = () => {
  const [ubicacionUsuario, setUbicacionUsuario] = useState(null);
  const [searchText, setSearchText] = useState('');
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
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>FlorIA</Text>
          <TouchableOpacity style={styles.profileButton}>
            <Icon name="person" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>
        <Text style={styles.headerSubtitle}>Encuentra centros de vacunación HPV</Text>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color={colors.gray} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar centros cercanos..."
            placeholderTextColor={colors.gray}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      {/* Map */}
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

      {/* Floating Action Buttons */}
      <TouchableOpacity
        style={styles.botonUbicacion}
        onPress={obtenerUbicacion}>
        <Icon name="my-location" size={24} color={colors.primary} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.botonFiltros}>
        <Icon name="tune" size={24} color={colors.white} />
      </TouchableOpacity>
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
    paddingTop: 10,
    paddingBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 8,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },
  headerSubtitle: {
    fontSize: 16,
    color: colors.textLight,
    marginBottom: 16,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.lightGray,
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 50,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  mapa: {
    flex: 1,
    marginTop: -15,
  },
  callout: {
    width: 280,
    borderRadius: 15,
  },
  calloutContainer: {
    padding: 15,
  },
  calloutTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  calloutDireccion: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 6,
  },
  calloutHorarios: {
    fontSize: 13,
    color: colors.textLight,
    marginBottom: 12,
  },
  vacunasContainer: {
    marginBottom: 15,
  },
  vacunasLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 5,
  },
  vacunaTipo: {
    fontSize: 12,
    color: colors.textLight,
    marginBottom: 2,
  },
  botonesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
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
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  },
  botonUbicacion: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    backgroundColor: colors.white,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  botonFiltros: {
    position: 'absolute',
    bottom: 170,
    right: 20,
    backgroundColor: colors.primary,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
});

export default MapaScreen;