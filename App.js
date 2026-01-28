import 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import { View, Text, ActivityIndicator } from 'react-native';

// Import das telas LIVERJ
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import InicioScreen from './src/screens/InicioScreen';
import InscricoesScreen from './src/screens/InscricoesScreen';
import EquipesScreen from './src/screens/EquipesScreen';
import CalendarioScreen from './src/screens/CalendarioScreen.js';
import RegulamentoScreen from './src/screens/RegulamentoScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Configuração das cores do LIVERJ
const LIVERJ_COLORS = {
  primary: '#FF6B00',     // Laranja LIVERJ
  secondary: '#0055A4',   // Azul
  dark: '#1A1A1A',        // Preto
  light: '#F8F9FA',       // Branco
  success: '#28A745',     // Verde
  warning: '#FFC107',     // Amarelo
  danger: '#DC3545',      // Vermelho
  gray: '#6C757D',        // Cinza
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          
          // Ícones customizados para LIVERJ
          switch (route.name) {
            case 'Início':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Inscrições':
              iconName = focused ? 'clipboard' : 'clipboard-outline';
              break;
            case 'Equipes':
              iconName = focused ? 'people' : 'people-outline';
              break;
            case 'Calendário':
              iconName = focused ? 'calendar' : 'calendar-outline';
              break;
            case 'Regulamento':
              iconName = focused ? 'document-text' : 'document-text-outline';
              break;
          }
          
          return (
            <View style={{ alignItems: 'center' }}>
              <Icon name={iconName} size={size} color={color} />
              {focused && (
                <View style={{
                  width: 6,
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: LIVERJ_COLORS.primary,
                  marginTop: 4,
                }} />
              )}
            </View>
          );
        },
        tabBarActiveTintColor: LIVERJ_COLORS.primary,
        tabBarInactiveTintColor: LIVERJ_COLORS.gray,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E0E0E0',
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerStyle: {
          backgroundColor: LIVERJ_COLORS.primary,
          elevation: 4,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
        headerTitleAlign: 'center',
      })}
    >
      <Tab.Screen 
        name="Início" 
        component={InicioScreen}
        options={{ 
          title: 'LIVERJ Supercopa Rio',
          headerTitle: () => (
            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: '#FFF', fontSize: 16, fontWeight: 'bold' }}>
                LIVERJ SUPERCOPA RIO
              </Text>
              <Text style={{ color: '#FFD700', fontSize: 12 }}>
                Liga Carioca de Vôlei
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Inscrições" 
        component={InscricoesScreen}
        options={{ title: 'INSCRIÇÕES 2026' }}
      />
      <Tab.Screen 
        name="Equipes" 
        component={EquipesScreen}
        options={{ title: 'EQUIPES' }}
      />
      <Tab.Screen 
        name="Calendário" 
        component={CalendarioScreen}
        options={{ title: 'CALENDÁRIO' }}
      />
      <Tab.Screen 
        name="Regulamento" 
        component={RegulamentoScreen}
        options={{ title: 'REGULAMENTO' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simula carregamento inicial
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  }, []);

  if (isLoading) {
    return (
      <SafeAreaProvider>
        <View style={{ 
          flex: 1, 
          justifyContent: 'center', 
          alignItems: 'center',
          backgroundColor: LIVERJ_COLORS.primary 
        }}>
          <ActivityIndicator size="large" color="#FFFFFF" />
          <Text style={{ 
            marginTop: 20, 
            color: '#FFFFFF', 
            fontSize: 18,
            fontWeight: 'bold' 
          }}>
            LIVERJ SUPERCOPA RIO
          </Text>
          <Text style={{ 
            color: '#FFD700', 
            fontSize: 14,
            marginTop: 5 
          }}>
            Carregando...
          </Text>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ 
              headerShown: false,
              animationEnabled: true 
            }}
          />
          <Stack.Screen 
            name="Register" 
            component={RegisterScreen}
            options={{ 
              title: 'CADASTRO',
              headerStyle: {
                backgroundColor: LIVERJ_COLORS.primary,
              },
              headerTintColor: '#fff',
            }}
          />
          <Stack.Screen 
            name="Main" 
            component={MainTabs} 
            options={{ 
              headerShown: false,
              gestureEnabled: false
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}