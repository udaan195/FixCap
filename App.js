import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';
import { fixCapTheme } from './constants/theme';
import { useAuthStore } from './stores/authStore'; 

// --- Screens Import ---
import RoleSelectionScreen from './app/index'; 
import LoginScreen from './app/(auth)/login';
import RegisterScreen from './app/(auth)/register';
import OtpScreen from './app/(auth)/otp';
import LoginTechScreen from './app/(auth)/login_tech'; 
import RegisterTechScreen from './app/(auth)/register_tech'; 
import OtpTechScreen from './app/(auth)/otp_tech';
import CustomerTabs from './app/(customer)/CustomerTabs'; 
import NotificationsScreen from './app/(customer)/notifications'; 
import TechnicianTabs from './app/(technician)/TechnicianTabs'; 
import NotificationsTechScreen from './app/(technician)/notifications_tech';
import ServiceListScreen from './app/(customer)/servicelist'; 
import ServiceDetailScreen from './app/(customer)/servicedetail';


const Stack = createStackNavigator();

export default function App() {
  // 🚀 फिक्स: अब हम 'appMode' का इस्तेमाल कर रहे हैं
  const { checkUser, user, appMode, isLoading } = useAuthStore();

  useEffect(() => {
    checkUser();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FFD428" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={styles.flex1}>
      <PaperProvider theme={fixCapTheme}>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            
            {/* 🚀 THE MAGIC: कंडीशनल राउटिंग 'appMode' के आधार पर */}
            {user ? (
              appMode === 'technician' ? (
                // 🛠️ Technician Flow
                <>
                  <Stack.Screen name="TechnicianTabs" component={TechnicianTabs} />
                  <Stack.Screen name="Notifications" component={NotificationsTechScreen} />
                </>
              ) : (
                // 🧑‍💼 Customer Flow
                <>
                  <Stack.Screen name="CustomerHome" component={CustomerTabs} />
                  <Stack.Screen name="Notifications" component={NotificationsScreen} />
              <Stack.Screen name="ServiceList" component={ServiceListScreen} />
              <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />        

                </>
              )
            ) : (
              // ❌ Auth Flow (Not Logged In)
              <>
                <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Register" component={RegisterScreen} />
                <Stack.Screen name="OTP" component={OtpScreen} />
                
                <Stack.Screen name="LoginTech" component={LoginTechScreen} />
                <Stack.Screen name="RegisterTech" component={RegisterTechScreen} />
                <Stack.Screen name="OtpTech" component={OtpTechScreen} />
              </>
            )}

          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  loadingContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#FAFAFA' 
  },
});
