import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {colors} from '../utils/colors';

const {width} = Dimensions.get('window');

const HomeScreen = ({navigation}) => {
  const quickActions = [
    {
      id: 1,
      title: 'Centros Cercanos',
      subtitle: 'Encuentra vacunación HPV',
      icon: 'location-on',
      color: colors.primary,
      screen: 'Mapa',
    },
    {
      id: 2,
      title: 'Mi Perfil de Salud',
      subtitle: 'Historial y recomendaciones',
      icon: 'person',
      color: colors.secondary,
      screen: 'Trazabilidad',
    },
    {
      id: 3,
      title: 'Consulta IA',
      subtitle: 'Pregunta sobre HPV',
      icon: 'chat',
      color: colors.accent,
      screen: 'Chatbot',
    },
    {
      id: 4,
      title: 'Educación',
      subtitle: 'Aprende sobre prevención',
      icon: 'school',
      color: colors.success,
      screen: 'Educación',
    },
  ];

  const stats = [
    {label: 'Centros Disponibles', value: '24', icon: 'local-hospital'},
    {label: 'Usuarios Activos', value: '1.2K', icon: 'people'},
    {label: 'Vacunas Registradas', value: '856', icon: 'verified'},
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>¡Hola!</Text>
            <Text style={styles.headerTitle}>Cuida tu salud con FlorIA</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Icon name="notifications" size={24} color={colors.primary} />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Icon name={stat.icon} size={24} color={colors.primary} />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map(action => (
              <TouchableOpacity
                key={action.id}
                style={[styles.actionCard, {borderLeftColor: action.color}]}
                onPress={() => navigation.navigate(action.screen)}>
                <View style={[styles.actionIcon, {backgroundColor: action.color}]}>
                  <Icon name={action.icon} size={24} color={colors.white} />
                </View>
                <View style={styles.actionContent}>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                </View>
                <Icon name="chevron-right" size={20} color={colors.gray} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Health Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Consejos de Salud</Text>
          <View style={styles.tipCard}>
            <View style={styles.tipHeader}>
              <Icon name="lightbulb" size={20} color={colors.warning} />
              <Text style={styles.tipTitle}>Tip del día</Text>
            </View>
            <Text style={styles.tipText}>
              La vacuna HPV es más efectiva cuando se administra antes del inicio de la actividad sexual. 
              ¡Consulta con tu médico sobre el mejor momento para vacunarte!
            </Text>
          </View>
        </View>

        {/* Emergency Contact */}
        <View style={styles.emergencyCard}>
          <View style={styles.emergencyHeader}>
            <Icon name="emergency" size={24} color={colors.danger} />
            <Text style={styles.emergencyTitle}>Contacto de Emergencia</Text>
          </View>
          <Text style={styles.emergencyText}>
            ¿Tienes dudas urgentes sobre vacunación?
          </Text>
          <TouchableOpacity style={styles.emergencyButton}>
            <Text style={styles.emergencyButtonText}>Llamar Línea de Salud</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  greeting: {
    fontSize: 16,
    color: colors.textLight,
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginHorizontal: 4,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  actionsGrid: {
    gap: 12,
  },
  actionCard: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 13,
    color: colors.textLight,
  },
  tipCard: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 16,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginLeft: 8,
  },
  tipText: {
    fontSize: 14,
    color: colors.textLight,
    lineHeight: 20,
  },
  emergencyCard: {
    backgroundColor: colors.danger,
    margin: 20,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  emergencyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
    marginLeft: 8,
  },
  emergencyText: {
    fontSize: 14,
    color: colors.white,
    textAlign: 'center',
    marginBottom: 16,
    opacity: 0.9,
  },
  emergencyButton: {
    backgroundColor: colors.white,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  emergencyButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.danger,
  },
});

export default HomeScreen;