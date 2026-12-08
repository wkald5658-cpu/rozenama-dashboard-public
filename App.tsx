import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import DashboardScreen from './src/screens/DashboardScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import CustomersScreen from './src/screens/CustomersScreen';
import MoreScreen from './src/screens/MoreScreen';
import { colors } from './src/theme';

const Tab = createBottomTabNavigator();

const icon = (emoji: string) => ({ color }: { color: string }) => (
  <Text style={{ fontSize: 18, opacity: color === colors.primary ? 1 : 0.45 }}>{emoji}</Text>
);

export default function App() {
  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        colors: { ...DefaultTheme.colors, background: colors.bg, primary: colors.primary },
      }}
    >
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: '#fff',
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.muted,
          tabBarLabelStyle: { fontSize: 11 },
        }}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen}
          options={{ title: 'لوحة الإحصائيات', tabBarLabel: 'الرئيسية', tabBarIcon: icon('📊') }} />
        <Tab.Screen name="Orders" component={OrdersScreen}
          options={{ title: 'الطلبات', tabBarLabel: 'الطلبات', tabBarIcon: icon('🧾') }} />
        <Tab.Screen name="Products" component={ProductsScreen}
          options={{ title: 'المنتجات والمخزون', tabBarLabel: 'المنتجات', tabBarIcon: icon('📦') }} />
        <Tab.Screen name="Customers" component={CustomersScreen}
          options={{ title: 'العملاء', tabBarLabel: 'العملاء', tabBarIcon: icon('👥') }} />
        <Tab.Screen name="More" component={MoreScreen}
          options={{ title: 'الإدارة', tabBarLabel: 'المزيد', tabBarIcon: icon('⚙️') }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
