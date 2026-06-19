import { Tabs } from 'expo-router';
import { Feather } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'index') {
            iconName = 'home';
          } else if (route.name === 'search') {
            iconName = 'search';
          } else if (route.name === 'reels') {
            iconName = 'play-circle';
          } else if (route.name === 'shop') {
            iconName = 'shopping-bag';
          } else if (route.name === 'profile') {
            iconName = 'user';
          }

          return <Feather name={iconName as any} size={size + 2} color={color} />;
        },
        // Assignment Requirements (DO NOT CHANGE)
        tabBarActiveTintColor: 'tomato', 
        tabBarInactiveTintColor: 'gray', 
        
        headerShown: true,
        headerTitleAlign: 'center',
        
        // --- NEW BLUE BACKGROUND & TEXT TYPE CHANGES ---
        headerStyle: {
          backgroundColor: '#e6f0ff', // Light Blue Background
          elevation: 0, 
          shadowOpacity: 0, 
        },
        headerTitleStyle: {
          fontWeight: '900',
          fontSize: 22,
          color: '#003366', // Dark Blue Text
          fontFamily: 'monospace', // Changed Text Type
          textTransform: 'uppercase', // Made text capital
          letterSpacing: 2, // Added spacing between letters
        },
        tabBarStyle: {
          backgroundColor: '#e6f0ff', // Matches header blue background
          height: 60,
          paddingBottom: 8,
          paddingTop: 5,
          borderTopWidth: 0, 
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: 'bold',
          fontFamily: 'monospace', // Changed Text Type for labels
        }
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="search" options={{ title: 'Search' }} />
      <Tabs.Screen name="reels" options={{ title: 'Reels' }} />
      <Tabs.Screen name="shop" options={{ title: 'Shop' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}