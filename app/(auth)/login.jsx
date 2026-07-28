import React, { useState, useEffect } from 'react'; // 👈 useEffect इम्पोर्ट किया
import { 
  View, Text, TextInput, StyleSheet, TouchableOpacity, 
  ImageBackground, KeyboardAvoidingView, Platform, ScrollView, Keyboard, ActivityIndicator
} from 'react-native';
import { Feather } from '@expo/vector-icons';

import { validatePhone } from '../../utils/validators';
import { strings } from '../../constants/translations';
import { useAppStore } from '../../stores/appStore';
import { useAuthStore } from '../../stores/authStore'; 

export default function LoginScreen({ navigation }) {
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { language, setLanguage } = useAppStore();
  const { signInWithOtp, user } = useAuthStore(); // 👈 user को भी निकाला
  const t = strings[language]; 

  // 🚀 नया गार्ड: अगर यूज़र पहले से लॉगिन है, तो सीधे होम पर भेजें
  useEffect(() => {
    if (user) {
      navigation.replace('CustomerHome');
    }
  }, [user]);

  const handleLogin = async () => {
    Keyboard.dismiss(); 
    
    const validationResult = validatePhone(phone);
    if (validationResult === 'empty') {
      setPhoneError(t.errPhoneEmpty);
      return;
    } else if (validationResult === 'invalid') {
      setPhoneError(t.errPhoneInvalid);
      return;
    }

    setPhoneError('');
    setLoading(true);

    const { error } = await signInWithOtp(phone, 'customer');
    setLoading(false);

    if (error) {
      // 🚀 Alert की जगह सीधे इनपुट के नीचे एरर दिखाएँ
      setPhoneError(error.message);
    } else {
      navigation.navigate('OTP', { phone, isRegister: false });
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <View style={styles.flex1}>
      <ImageBackground source={require('../../assets/images/auth_bg.png')} style={styles.background} resizeMode="cover">
        <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
          <Feather name="globe" size={16} color="#1A1A1A" style={{ marginRight: 5 }} />
          <Text style={styles.langText}>{language === 'en' ? 'हिंदी' : 'English'}</Text>
        </TouchableOpacity>

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex1}>
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            
            <View style={styles.headerContainer}>
              <View style={styles.logoCircle}>
                <Text style={styles.logoText}>FC</Text>
              </View>
              <Text style={styles.title}>{t.welcomeBack}</Text>
              <Text style={styles.subtitle}>{t.loginSubtitle}</Text>
            </View>

            <View style={styles.card}>
              
              <View style={[styles.inputContainer, phoneError ? styles.inputErrorBorder : null]}>
                <Feather name="smartphone" size={20} color={phoneError ? "#FF3B30" : "#8E8E93"} style={styles.icon} />
                <TextInput style={styles.input} placeholder={t.mobilePlaceholder} placeholderTextColor="#8E8E93" keyboardType="phone-pad" maxLength={10} value={phone} onChangeText={(val) => { const formatted = val.replace(/[^0-9]/g, ''); setPhone(formatted); if (phoneError) setPhoneError(''); }} />
              </View>

              {/* 🚀 एरर यहीं दिखेगा */}
              {phoneError ? <Text style={styles.errorText}>{phoneError}</Text> : null}

              <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading}>
                {loading ? <ActivityIndicator color="#1A1A1A" /> : <Text style={styles.loginButtonText}>{t.loginBtn}</Text>}
              </TouchableOpacity>

              <View style={styles.linksContainer}>
                <TouchableOpacity style={styles.linkButton} onPress={() => navigation.navigate('Register')}>
                  <Feather name="user-plus" size={16} color="#FFD428" />
                  <Text style={styles.linkText}>{t.newUserHint}</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.scrollSpacer} />

          </ScrollView>
        </KeyboardAvoidingView>

        <View style={styles.absoluteFooter}>
          <Text style={styles.footerText}>🇮🇳 Made with ❤️ in India 🇮🇳</Text>
        </View>

      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 }, background: { flex: 1, width: '100%', height: '100%' }, scrollContainer: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 20 }, langToggle: { position: 'absolute', top: 50, right: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF9E6', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#FFD428', zIndex: 10 }, langText: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A' }, headerContainer: { alignItems: 'center', marginTop: 80, marginBottom: 30 }, logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#FFD428', justifyContent: 'center', alignItems: 'center', elevation: 5 }, logoText: { fontSize: 40, fontWeight: '900', color: '#1A1A1A', letterSpacing: -2 }, title: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A', marginTop: 15 }, subtitle: { fontSize: 16, color: '#8E8E93', marginTop: 5 }, card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 10 }, inputContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12, paddingHorizontal: 15, height: 55, backgroundColor: '#FAFAFA', marginBottom: 10 }, inputErrorBorder: { borderColor: '#FF3B30', backgroundColor: '#FFF0F0' }, icon: { marginRight: 10 }, input: { flex: 1, fontSize: 16, color: '#1A1A1A' }, errorText: { color: '#FF3B30', fontSize: 12, marginBottom: 15, marginLeft: 5 }, loginButton: { backgroundColor: '#FFD428', borderRadius: 12, height: 55, justifyContent: 'center', alignItems: 'center', marginBottom: 20 }, loginButtonText: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' }, linksContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }, linkButton: { flexDirection: 'row', alignItems: 'center', gap: 5 }, linkText: { fontSize: 14, color: '#1A1A1A', fontWeight: '500' }, scrollSpacer: { height: 150 }, absoluteFooter: { position: 'absolute', bottom: 20, width: '100%', alignItems: 'center' }, footerText: { fontSize: 14, color: '#1A1A1A', fontWeight: '500' }
});
