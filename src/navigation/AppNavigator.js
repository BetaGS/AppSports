import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

// Telas
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import AthletesScreen from '../screens/AthletesScreen';
import TeamsScreen from '../screens/TeamsScreen';
import CoachesScreen from '../screens/CoachesScreen';
import CompetitionsScreen from '../screens/CompetitionsScreen';
import RankingsScreen from '../screens/RankingsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Atletas') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Times') {
            iconName = focused ? 'shirt' : 'shirt-outline';
          } else if (route.name === 'Treinadores') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'Competições') {
            iconName = focused ? 'trophy' : 'trophy-outline';
          } else if (route.name === 'Classificações') {
            iconName = focused ? 'stats-chart' : 'stats-chart-outline';
          }
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#1E88E5',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Atletas" component={AthletesScreen} />
      <Tab.Screen name="Times" component={TeamsScreen} />
      <Tab.Screen name="Treinadores" component={CoachesScreen} />
      <Tab.Screen name="Competições" component={CompetitionsScreen} />
      <Tab.Screen name="Classificações" component={RankingsScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="Register" 
            component={RegisterScreen}
            options={{ title: 'Cadastro' }}
          />
          <Stack.Screen 
            name="Main" 
            component={MainTabs} 
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}