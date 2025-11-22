// src/navigation/MainTabNavigator.js
// Bottom tab navigation for the main authenticated experience.
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Feather } from '@expo/vector-icons';
import HomeScreen from '../screens/home/HomeScreen';
import TipDetailsScreen from '../screens/home/TipDetailsScreen';
import ExerciseTrackerScreen from '../screens/exercises/ExerciseTrackerScreen';
import WaterTrackerScreen from '../screens/water/WaterTrackerScreen';
import FavoritesScreen from '../screens/favorites/FavoritesScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import { useAppTheme } from '../theme';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();

const HomeStackScreen = () => {
  const theme = useAppTheme();
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.card },
        headerTintColor: theme.colors.textPrimary,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <HomeStack.Screen name="HomeMain" component={HomeScreen} options={{ title: 'Home' }} />
      <HomeStack.Screen name="TipDetails" component={TipDetailsScreen} options={{ title: 'Tip details' }} />
    </HomeStack.Navigator>
  );
};

const MainTabNavigator = () => {
  const theme = useAppTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
          height: 70,
          paddingBottom: 12,
          paddingTop: 8,
        },
        tabBarIcon: ({ color, size }) => {
          const iconMap = {
            Home: 'home',
            Exercises: 'activity',
            Water: 'droplet',
            Favorites: 'heart',
            Profile: 'user',
          };
          const iconName = iconMap[route.name] || 'circle';
          return <Feather name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStackScreen} />
      <Tab.Screen name="Exercises" component={ExerciseTrackerScreen} />
      <Tab.Screen name="Water" component={WaterTrackerScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
