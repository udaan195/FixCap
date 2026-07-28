import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';

// सारी स्क्रीन्स इम्पोर्ट करें (नए नामों के साथ)
import CustomerHome from './home';
import ExploreScreen from './explore';       // 👈 Services की जगह
import MyBookingsScreen from './mybookings'; // 👈 Invoices की जगह
import ProfileScreen from './profile';
import BookNowScreen from './booknow';
const Tab = createBottomTabNavigator();

// कस्टम टैब बार का डिज़ाइन
function CustomTabBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        // Book Now (Center Floating Button)
                // Book Now (Center Floating Button)
        if (route.name === 'BookNow') {
          return (
            <View key={route.key} style={styles.fabContainer}>
              {/* 👇 यहाँ alert को हटाकर onPress लगा दिया है */}
              <TouchableOpacity style={styles.fab} onPress={onPress}>
                <Feather name="plus" size={32} color="#1A1A1A" />
              </TouchableOpacity>
              <Text style={styles.fabText}>Book Now</Text>
            </View>
          );
        }


        // Icons for normal tabs
        let iconName;
        if (route.name === 'Home') iconName = 'home';
        else if (route.name === 'Explore') iconName = 'compass';        // 👈 नया Compass आइकॉन
        else if (route.name === 'My Bookings') iconName = 'calendar';   // 👈 नया Calendar आइकॉन
        else if (route.name === 'Profile') iconName = 'user';

        return (
          <TouchableOpacity key={route.key} style={styles.tabItem} onPress={onPress}>
            <Feather name={iconName} size={24} color={isFocused ? "#FFD428" : "#8E8E93"} />
            <Text style={[styles.tabText, isFocused && { color: "#FFD428", fontWeight: 'bold' }]}>
              {route.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function CustomerTabs() {
  return (
    <Tab.Navigator tabBar={(props) => <CustomTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={CustomerHome} />
      
      {/* 👇 नए टैब्स */}
      <Tab.Screen name="Explore" component={ExploreScreen} />
      
      {/* यह Dummy स्क्रीन है, असली एक्शन CustomTabBar में होगा */}
      
      <Tab.Screen name="BookNow" component=
        {BookNowScreen} />
      <Tab.Screen name="My Bookings" component={MyBookingsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: { position: 'absolute', bottom: 0, width: '100%', height: 75, backgroundColor: '#FFFFFF', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 15, alignItems: 'center', borderTopWidth: 1, borderColor: '#E5E5EA', elevation: 15, shadowColor: '#000', shadowOffset: { width: 0, height: -5 }, shadowOpacity: 0.05, shadowRadius: 10 },
  tabItem: { alignItems: 'center', justifyContent: 'center', flex: 1, paddingBottom: Platform.OS === 'ios' ? 15 : 0 },
  tabText: { fontSize: 11, color: '#8E8E93', marginTop: 4 },
  
  fabContainer: { alignItems: 'center', justifyContent: 'center', top: -20 },
  fab: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#FFD428', justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#FFD428', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.4, shadowRadius: 10, borderWidth: 4, borderColor: '#FAFAFA' },
  fabText: { fontSize: 11, color: '#8E8E93', marginTop: 5, fontWeight: '500' }
});
