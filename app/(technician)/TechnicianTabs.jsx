import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

// 🚀 सही पाथ और नाम के साथ सभी स्क्रीन इम्पोर्ट की गईं
import TechnicianHome from './home_tech'; 
import OrdersTechScreen from './orders_tech';
import LeadsTechScreen from './leads_tech';
import EarningsTechScreen from './earnings_tech';
import TechnicianProfileScreen from './profile_tech';

const Tab = createBottomTabNavigator();

export default function TechnicianTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#064CE5',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={TechnicianHome} 
        options={{
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, focused && styles.activeIconBg]}>
              <Ionicons name={focused ? "home" : "home-outline"} size={22} color={color} />
            </View>
          ),
        }} 
      />
      
      <Tab.Screen 
        name="Orders" 
        component={OrdersTechScreen} 
        options={{
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, focused && styles.activeIconBg]}>
              <MaterialCommunityIcons name={focused ? "clipboard-list" : "clipboard-list-outline"} size={24} color={color} />
            </View>
          ),
        }} 
      />

      <Tab.Screen 
        name="Leads" 
        component={LeadsTechScreen} 
        options={{
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, focused && styles.activeIconBg]}>
              <Ionicons name={focused ? "flash" : "flash-outline"} size={22} color={color} />
            </View>
          ),
        }} 
      />

      <Tab.Screen 
        name="Earnings" 
        component={EarningsTechScreen} 
        options={{
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, focused && styles.activeIconBg]}>
              <Ionicons name={focused ? "wallet" : "wallet-outline"} size={22} color={color} />
            </View>
          ),
        }} 
      />
      
      <Tab.Screen 
        name="Profile" 
        component={TechnicianProfileScreen} 
        options={{
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, focused && styles.activeIconBg]}>
              <Ionicons name={focused ? "person" : "person-outline"} size={22} color={color} />
            </View>
          ),
        }} 
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: Platform.OS === 'ios' ? 85 : 68,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: 0,
    elevation: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -4 },
    paddingBottom: Platform.OS === 'ios' ? 22 : 6,
    paddingTop: 6,
  },
  tabBarLabel: { fontSize: 10, fontWeight: '700', marginTop: 2 },
  iconContainer: { width: 38, height: 32, justifyContent: 'center', alignItems: 'center', borderRadius: 10 },
  activeIconBg: { backgroundColor: '#EBF2FF' }
});
