import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // Importando os ícones oficiais do Expo
import { CartProvider } from './src/Context/CartContext';

import { Home } from './src/pages/Home';
import { Reserva } from './src/pages/Reserva';
import { Perfil } from './src/pages/Perfil';
import { COLORS } from './src/styles/theme';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <CartProvider> 
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
        
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: COLORS.primary, // Dourado quando selecionado
            tabBarInactiveTintColor: COLORS.textSecondary, // Cinza quando inativo
            tabBarStyle: {
              backgroundColor: COLORS.surface,
              borderTopWidth: 1,
              borderTopColor: COLORS.border,
              height: 60,
              paddingBottom: 8,
              paddingTop: 8,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '600',
            },
            // Lógica para renderizar o ícone correto baseado na rota ativa
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: any = 'home-outline';

              if (route.name === 'Home') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'Reserva') {
                iconName = focused ? 'calendar' : 'calendar-outline';
              } else if (route.name === 'Perfil') {
                iconName = focused ? 'person' : 'person-outline';
              }

              return <Ionicons name={iconName} size={size - 2} color={color} />;
            },
          })}
        >
          <Tab.Screen 
            name="Home" 
            component={Home} 
            options={{ tabBarLabel: 'Home' }}
          />
          <Tab.Screen 
            name="Reserva" 
            component={Reserva} 
            options={{ tabBarLabel: 'Reservas' }}
          />
          <Tab.Screen 
            name="Perfil" 
            component={Perfil} 
            options={{ tabBarLabel: 'Perfil' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
    </CartProvider> 
  );
}