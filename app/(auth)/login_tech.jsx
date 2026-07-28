import React, { useState, useEffect } from 'react';
import { 
  View, Text, TextInput, StyleSheet, TouchableOpacity, 
  ImageBackground, KeyboardAvoidingView, Platform, ScrollView, Keyboard, ActivityIndicator
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

import { validatePhone } from '../../utils/validators';
import { strings } from '../../constants/translations';
import { useAppStore } from '../../stores/appStore';
import { useAuthStore } from '../../stores/authStore'; 

export default function LoginTechScreen({ navigation }) {
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { language, setLanguage } = useAppStore();
  const { signInWithOtp, user, profile } = useAuthStore(); 
  const t = strings[language]; 

  // 🚀 नया गार्ड: अगर यूज़र पहले से लॉगिन है तो सीधे Technician Home पर भेजें
  useEffect(() => {
    if (user && (profile?.role === 'technician' || profile?.role === 'both')) {
      navigation.replace('TechnicianHome');
    }
  }, [user, profile]);

  const handleLogin = async () => {
    Keyboard.dismiss(); 
    
    const validationResult = validatePhone(phone);
    if (validationResult === 'empty') {
      setPhoneError(t.errPhoneEmpty || "Please enter mobile number");
      return;
    } else if (validationResult === 'invalid') {
      setPhoneError(t.errPhoneInvalid || "Invalid mobile number");
      return;
    }

    setPhoneError('');
    setLoading(true);

    // 🚀 'technician' रोल पास किया गया
    const { error } = await signInWithOtp(phone, 'technician');
    setLoading(false);

    if (error) {
      // 🚀 Alert की जगह सीधे इनपुट के नीचे एरर दिखाएँ
      setPhoneError(error.message);
    } else {
      navigation.navigate('OtpTech', { phone, isRegister: false });
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <View style={styles.flex1}>
      <ImageBackground source={require('../../assets/images/login_tech.png')} style={styles.background} resizeMode="cover">
        
        <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
          <Feather name="globe" size={16} color="#0066FF" style={{ marginRight: 5 }} />
          <Text style={styles.langText}>{language === 'en' ? 'हिंदी' : 'English'}</Text>
        </TouchableOpacity>

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex1}>
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            
            {/* Back Button */}
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Feather name="arrow-left" size={24} color="#1A1A1A" />
            </TouchableOpacity>

            <View style={styles.headerContainer}>
              <View style={styles.logoCircle}>
                <MaterialCommunityIcons name="account-hard-hat" size={40} color="#FFFFFF" />
              </View>
              <Text style={styles.title}>{t.roleTechTitle || "Partner Login"}</Text>
              <Text style={styles.subtitle}>Login to accept new jobs</Text>
            </View>

            <View style={styles.card}>
              
              <View style={[styles.inputContainer, phoneError ? styles.inputErrorBorder : null]}>
                <Feather name="smartphone" size={20} color={phoneError ? "#FF3B30" : "#8E8E93"} style={styles.icon} />
                <TextInput 
                  style={styles.input} 
                  placeholder={t.mobilePlaceholder || "Mobile Number"} 
                  placeholderTextColor="#8E8E93" 
                  keyboardType="phone-pad" 
                  maxLength={10} 
                  value={phone} 
                  onChangeText={(val) => { 
                    const formatted = val.replace(/[^0-9]/g, ''); 
                    setPhone(formatted); 
                    if (phoneError) setPhoneError(''); 
                  }} 
                />
              </View>

              {/* 🚀 एरर यहीं दिखेगा */}
              {phoneError ? <Text style={styles.errorText}>{phoneError}</Text> : null}

              <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading}>
                {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.loginButtonText}>{t.loginBtn || "Login"}</Text>}
              </TouchableOpacity>

              <View style={styles.linksContainer}>
                <TouchableOpacity style={styles.linkButton} onPress={() => navigation.navigate('RegisterTech')}>
                  <Feather name="user-plus" size={16} color="#0066FF" />
                  <Text style={styles.linkText}>{t.newUserHint || "New Partner? Register Here"}</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.scrollSpacer} />

          </ScrollView>
        </KeyboardAvoidingView>

      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 }, background: { flex: 1, width: '100%', height: '100%', backgroundColor: '#FAFAFA' }, scrollContainer: { flexGrow: 1, paddingHorizontal: 20 }, langToggle: { position: 'absolute', top: 50, right: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#0066FF', zIndex: 10, elevation: 2 }, langText: { fontSize: 13, fontWeight: 'bold', color: '#0066FF' }, backButton: { marginTop: Platform.OS === 'ios' ? 50 : 40, alignSelf: 'flex-start', padding: 5, marginBottom: 10, backgroundColor: '#FFFFFF', borderRadius: 12, elevation: 2 }, headerContainer: { alignItems: 'center', marginTop: 20, marginBottom: 30 }, logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#0066FF', justifyContent: 'center', alignItems: 'center', elevation: 5 }, title: { fontSize: 26, fontWeight: 'bold', color: '#1A1A1A', marginTop: 15 }, subtitle: { fontSize: 15, color: '#8E8E93', marginTop: 5 }, card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, elevation: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, borderWidth: 1, borderColor: '#F2F2F7' }, inputContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12, paddingHorizontal: 15, height: 55, backgroundColor: '#FAFAFA', marginBottom: 10 }, inputErrorBorder: { borderColor: '#FF3B30', backgroundColor: '#FFF0F0' }, icon: { marginRight: 10 }, input: { flex: 1, fontSize: 16, color: '#1A1A1A' }, errorText: { color: '#FF3B30', fontSize: 12, marginBottom: 15, marginLeft: 5 }, loginButton: { backgroundColor: '#0066FF', borderRadius: 12, height: 55, justifyContent: 'center', alignItems: 'center', marginBottom: 20 }, loginButtonText: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' }, linksContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }, linkButton: { flexDirection: 'row', alignItems: 'center', gap: 5 }, linkText: { fontSize: 14, color: '#0066FF', fontWeight: '600' }, scrollSpacer: { height: 100 }
});
