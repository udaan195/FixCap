import React, { useState, useEffect, useRef } from 'react';
import { 
  View, Text, TextInput, StyleSheet, TouchableOpacity, 
  ImageBackground, KeyboardAvoidingView, Platform, ScrollView, Alert 
} from 'react-native';
import { Feather } from '@expo/vector-icons';

import { strings } from '../../constants/translations';
import { useAppStore } from '../../stores/appStore';
import { useAuthStore } from '../../stores/authStore'; // Zustand Auth Store

export default function OtpScreen({ route, navigation }) {
  const phone = route?.params?.phone || '9876543210';
  const isRegister = route?.params?.isRegister || false;

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(45);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef([]);

  const { language, setLanguage } = useAppStore();
  const { verifyOtp, signInWithOtp } = useAuthStore();
  const t = strings[language];

  useEffect(() => {
    let interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text.length !== 0 && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // OTP वेरिफाई करने का असली फंक्शन
    const handleVerify = async () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 6) {
      Alert.alert("Error", "Please enter 6-digit OTP");
      return;
    }

    setLoading(true);
    const { error } = await verifyOtp(phone, enteredOtp);
    setLoading(false);

    if (error) {
      Alert.alert("Verification Failed", error.message);
    } 
    // 👇 यहाँ से navigation.replace हटा दिया गया है
  };


  const handleResend = async () => {
    setTimer(45);
    await signInWithOtp(phone);
    Alert.alert("Success", "OTP resent successfully!");
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <View style={styles.flex1}>
      <ImageBackground 
        source={require('../../assets/images/auth_bg.png')} 
        style={styles.background}
        resizeMode="cover"
      >
        <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
          <Feather name="globe" size={16} color="#1A1A1A" style={{ marginRight: 5 }} />
          <Text style={styles.langText}>{language === 'en' ? 'हिंदी' : 'English'}</Text>
        </TouchableOpacity>

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex1}>
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Feather name="arrow-left" size={24} color="#1A1A1A" />
            </TouchableOpacity>

            <View style={styles.headerContainer}>
              <View style={styles.logoCircle}>
                <Text style={styles.logoText}>FC</Text>
              </View>
              <Text style={styles.title}>{t.verifyOtpTitle}</Text>
              <Text style={styles.subtitle}>{t.verifyOtpSubtitle}</Text>
              <Text style={styles.phoneText}>+91 {phone}</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardLabel}>{t.enter6Digit}</Text>
              
              <View style={styles.otpContainer}>
                {otp.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={(ref) => (inputRefs.current[index] = ref)}
                    style={[
                      styles.otpInput,
                      digit !== '' && styles.otpInputActive 
                    ]}
                    keyboardType="number-pad"
                    maxLength={1}
                    value={digit}
                    onChangeText={(text) => handleOtpChange(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    selectTextOnFocus
                  />
                ))}
              </View>

              <View style={styles.resendContainer}>
                <Text style={styles.resendText}>{t.didntReceive}</Text>
                <TouchableOpacity disabled={timer > 0} onPress={handleResend}>
                  <Text style={[styles.resendLink, timer > 0 && { color: '#8E8E93' }]}>
                    {t.resendOtp}
                  </Text>
                </TouchableOpacity>
              </View>
              
              <Text style={styles.timerText}>
                {timer > 0 ? `00:${timer < 10 ? `0${timer}` : timer}` : ' '}
              </Text>

              <TouchableOpacity 
                style={styles.verifyButton} 
                onPress={handleVerify}
                disabled={loading}
              >
                <Text style={styles.verifyButtonText}>
                  {loading ? "Verifying..." : (isRegister ? t.verifyRegister : t.verifyLogin)}
                </Text>
              </TouchableOpacity>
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
  flex1: { flex: 1 },
  background: { flex: 1, width: '100%', height: '100%' },
  scrollContainer: { flexGrow: 1, paddingHorizontal: 20 },
  
  langToggle: { position: 'absolute', top: 50, right: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF9E6', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#FFD428', zIndex: 10 },
  langText: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A' },

  backButton: { marginTop: 50, alignSelf: 'flex-start', padding: 10, marginLeft: -10 },

  headerContainer: { alignItems: 'center', marginBottom: 20, marginTop: -10 },
  logoCircle: { width: 65, height: 65, borderRadius: 32.5, backgroundColor: '#FFD428', justifyContent: 'center', alignItems: 'center', elevation: 5 },
  logoText: { fontSize: 30, fontWeight: '900', color: '#1A1A1A', letterSpacing: -1 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginTop: 10 },
  subtitle: { fontSize: 14, color: '#8E8E93', marginTop: 5 },
  phoneText: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A', marginTop: 3 },

  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 10 },
  cardLabel: { textAlign: 'center', fontSize: 14, color: '#1A1A1A', fontWeight: '500', marginBottom: 15 },
  
  otpContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  otpInput: { width: 42, height: 50, borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10, backgroundColor: '#FAFAFA', textAlign: 'center', fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  otpInputActive: { borderColor: '#FFD428', backgroundColor: '#FFFFFF' },

  resendContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 5 },
  resendText: { fontSize: 14, color: '#1A1A1A' },
  resendLink: { fontSize: 14, fontWeight: 'bold', color: '#0056D2' }, 
  timerText: { textAlign: 'center', fontSize: 13, color: '#8E8E93', marginBottom: 15, height: 18 },

  verifyButton: { backgroundColor: '#FFD428', borderRadius: 10, height: 50, justifyContent: 'center', alignItems: 'center' },
  verifyButtonText: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },

  scrollSpacer: { height: 120 }, 
  absoluteFooter: { position: 'absolute', bottom: 20, width: '100%', alignItems: 'center' },
  footerText: { fontSize: 14, color: '#1A1A1A', fontWeight: '500' }
});
