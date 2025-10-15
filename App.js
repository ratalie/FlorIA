import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {StatusBar, StyleSheet} from 'react-native';

import MapaScreen from './src/screens/MapaScreen';
import EducacionScreen from './src/screens/EducacionScreen';
import RecordatoriosScreen from './src/screens/RecordatoriosScreen';
import ChatbotScreen from './src/screens/ChatbotScreen';
import VaccinationTrackingScreen from './src/screens/VaccinationTrackingScreen';
import {colors} from './src/utils/colors';

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />
      <Tab.Navigator
        screenOptions={({route}) => ({
          tabBarIcon: ({focused, color, size}) => {
            let iconName;
            switch (route.name) {
              case 'Mapa':
                iconName = 'location-on';
                break;
              case 'Educación':
                iconName = 'school';
                break;
              case 'Recordatorios':
                iconName = 'notifications';
                break;
              case 'Chatbot':
                iconName = 'chat';
                break;
              case 'Trazabilidad':
                iconName = 'verified-user';
                break;
            }
            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.gray,
          tabBarStyle: styles.tabBar,
          headerStyle: {backgroundColor: colors.primary},
          headerTintColor: colors.white,
          headerTitleStyle: {fontWeight: 'bold'},
        })}>
        <Tab.Screen 
          name="Mapa" 
          component={MapaScreen}
          options={{title: 'Centros Cercanos'}}
        />
        <Tab.Screen 
          name="Educación" 
          component={EducacionScreen}
          options={{title: 'Información HPV'}}
        />
        <Tab.Screen 
          name="Recordatorios" 
          component={RecordatoriosScreen}
          options={{title: 'Mis Citas'}}
        />
        <Tab.Screen 
          name="Chatbot" 
          component={ChatbotScreen}
          options={{title: 'Consultas'}}
        />
        <Tab.Screen 
          name="Trazabilidad" 
          component={VaccinationTrackingScreen}
          options={{title: 'Mis Vacunas'}}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    paddingBottom: 5,
    paddingTop: 5,
    height: 60,
  },
});

export default App;