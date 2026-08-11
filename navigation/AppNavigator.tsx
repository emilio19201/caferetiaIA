// navigation/AppNavigator.tsx
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import DashboardScreen from '../screens/DashboardScreen';
import ProductsScreen from '../screens/ProductsScreen';
import UsersScreen from '../screens/UsersScreen';
import NewProductScreen from '../screens/NewProductScreen';
import RegisterFaceScreen from '../screens/RegisterFaceScreen'; 

type RootTabParamList = {
  Dashboard: undefined;
  Products: undefined;
  Users: undefined;
  NewProduct: undefined;
  RegisterFace: undefined; 
};

const Tab = createBottomTabNavigator<RootTabParamList>();

interface TabIconProps {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  size: number;
  focused: boolean;
  label: string;
}

const TabIcon = ({ icon, color, size, focused, label }: TabIconProps) => (
  <View className="items-center">
    <Ionicons name={icon} size={size} color={color} />
    <Text className={`text-[10px] ${focused ? 'text-[#33210d] font-semibold' : 'text-[#4e453d]'}`}>
      {label}
    </Text>
  </View>
);

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#d2c4ba',
          height: 70,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#33210d',
        tabBarInactiveTintColor: '#4e453d',
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon icon="home" color={color} size={size} focused={focused} label="Dashboard" />
          ),
        }}
      />
      <Tab.Screen 
        name="Products" 
        component={ProductsScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon icon="cube" color={color} size={size} focused={focused} label="Productos" />
          ),
        }}
      />
      <Tab.Screen 
        name="Users" 
        component={UsersScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon icon="people" color={color} size={size} focused={focused} label="Usuarios" />
          ),
        }}
      />
      <Tab.Screen 
        name="NewProduct" 
        component={NewProductScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon icon="add-circle" color={color} size={size} focused={focused} label="Nuevo" />
          ),
        }}
      />
      <Tab.Screen 
        name="RegisterFace" 
        component={RegisterFaceScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon icon="camera" color={color} size={size} focused={focused} label="IA Rostros" />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
