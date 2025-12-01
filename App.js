import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {StatusBar, StyleSheet} from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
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
      <StatusBar backgroundColor={colors.background} barStyle="dark-content" />
      <Tab.Navigator
        screenOptions={({route}) => ({
          tabBarIcon: ({focused, color, size}) => {
            let iconName;
            switch (route.name) {
              case 'Inicio':
                iconName = 'home';
                break;
              case 'Mapa':
                iconName = 'location-on';
                break;
              case 'Chatbot':
                iconName = 'chat';
                break;
              case 'Perfil':
                iconName = 'person';
                break;
            }
            return <Icon name={iconName} size={focused ? 26 : 22} color={color} />;
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.gray,
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabLabel,
          headerShown: false,
        })}>
        <Tab.Screen 
          name="Inicio" 
          component={HomeScreen}
        />
        <Tab.Screen 
          name="Mapa" 
          component={MapaScreen}
        />
        <Tab.Screen 
          name="Chatbot" 
          component={ChatbotScreen}
        />
        <Tab.Screen 
          name="Perfil" 
          component={VaccinationTrackingScreen}
        />
        <Tab.Screen 
          name="Educación" 
          component={EducacionScreen}
          options={{tabBarButton: () => null}}
        />
        <Tab.Screen 
          name="Recordatorios" 
          component={RecordatoriosScreen}
          options={{tabBarButton: () => null}}
        />
        <Tab.Screen 
          name="Trazabilidad" 
          component={VaccinationTrackingScreen}
          options={{tabBarButton: () => null}}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.white,
    borderTopWidth: 0,
    elevation: 20,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: -2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    paddingBottom: 8,
    paddingTop: 8,
    height: 70,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
});

export default App;