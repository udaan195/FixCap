import React, { useState, useEffect, useRef } from 'react';
import { 
  View, Text, TextInput, StyleSheet, TouchableOpacity, 
  ImageBackground, KeyboardAvoidingView, Platform, ScrollView, Alert, SafeAreaView, StatusBar 
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

import { strings } from '../../constants/translations';
import { useAppStore } from '../../stores/appStore';
import { useAuthStore } from '../../stores/authStore'; // 👈 असली Auth Store इम्पोर्ट किया गया है

export default function OtpTechScreen({ route, navigation }) {
  const phone = route?.params?.phone || '9876543210';
  const isRegister = route?.params?.isRegister || false;

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(45);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef([]);

  const { language, setLanguage } = useAppStore();
  const t = strings[language];

  // 👈 Auth Store से असली फंक्शन्स निकाले गए हैं
  const { verifyOtp, signInWithOtp, registerWithOtp } = useAuthStore(); 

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

  // 🚀 1. असली OTP Verify फंक्शन
  const handleVerify = async () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 6) {
      Alert.alert("Error", t.errOtpIncomplete || "Please enter 6-digit OTP");
      return;
    }

    setLoading(true);
    
    // 👇 यहाँ 'technician' रोल पास किया गया है!
    const { error } = await verifyOtp(phone, enteredOtp, 'technician');
    
    setLoading(false);

    if (error) {
      Alert.alert("Verification Failed", error.message);
    } else {
      Alert.alert("Success", t.successVerify || "OTP Verified Successfully!");
      // सफल होने पर टेक्नीशियन के होम पेज पर भेजें
      // navigation.replace('TechnicianHome');
    }
  };

  // 🚀 2. असली Resend OTP फंक्शन
  const handleResend = async () => {
    setTimer(45);
    
    let res;
    if (isRegister) {
      // अगर रजिस्टर कर रहा था, तो रजिस्टर वाला OTP दोबारा भेजें
      res = await registerWithOtp(phone, 'technician');
    } else {
      // अगर लॉगिन कर रहा था, तो लॉगिन वाला OTP दोबारा भेजें
      res = await signInWithOtp(phone, 'technician');
    }

    if (res.error) {
      Alert.alert("Error", res.error.message);
    } else {
      Alert.alert("Success", language === 'hi' ? "OTP दोबारा भेज दिया गया है!" : "OTP resent successfully!");
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <ImageBackground 
      source={require('../../assets/images/login_tech.png')} 
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea}>
        
        {/* Language Toggle Button */}
        <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
          <Feather name="globe" size={15} color="#0066FF" style={{ marginRight: 5 }} />
          <Text style={styles.langText}>{language === 'en' ? 'हिंदी' : 'English'}</Text>
        </TouchableOpacity>

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex1}>
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            
            {/* Back Button */}
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Feather name="arrow-left" size={24} color="#1A1A1A" />
            </TouchableOpacity>

            {/* Header / Icon */}
            <View style={styles.headerContainer}>
              <View style={styles.techIconBg}>
                <MaterialCommunityIcons name="shield-check-outline" size={40} color="#0066FF" />
              </View>
              <Text style={styles.title}>{t.verifyOtpTitle}</Text>
              <Text style={styles.subtitle}>{t.verifyOtpSubtitle}</Text>
              <Text style={styles.phoneText}>+91 {phone}</Text>
            </View>

            {/* OTP Card */}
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
                  {loading ? (language === 'hi' ? "वेरिफाई हो रहा है..." : "Verifying...") : (isRegister ? t.verifyRegister : t.verifyLogin)}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.scrollSpacer} />

          </ScrollView>
        </KeyboardAvoidingView>

        {/* Fixed Footer (Always in English) */}
        <View style={styles.absoluteFooter}>
           <Text style={styles.footerText}>Made with ❤️ in India</Text>
        </View>

      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  backgroundImage: { flex: 1, backgroundColor: '#FAFAFA' },
  safeArea: { flex: 1, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  
  scrollContainer: { flexGrow: 1, paddingHorizontal: 20, paddingBottom: 60 },
  
  langToggle: { 
    position: 'absolute', top: Platform.OS === 'android' ? 35 : 15, right: 20, 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', 
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, 
    borderWidth: 1, borderColor: '#E5E5EA', elevation: 3, zIndex: 10 
  },
  langText: { fontSize: 13, fontWeight: 'bold', color: '#0066FF' },

  backButton: { marginTop: 10, alignSelf: 'flex-start', padding: 5, marginBottom: 10 },

  headerContainer: { alignItems: 'center', marginBottom: 20 },
  techIconBg: { 
    width: 75, height: 75, borderRadius: 37.5, backgroundColor: '#FFFFFF', 
    justifyContent: 'center', alignItems: 'center', marginBottom: 12, 
    elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, shadowRadius: 6, borderWidth: 1, borderColor: '#EBF2FF' 
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginTop: 4 },
  subtitle: { fontSize: 13, color: '#666666', marginTop: 4, textAlign: 'center' },
  phoneText: { fontSize: 15, fontWeight: 'bold', color: '#1A1A1A', marginTop: 2 },

  card: { 
    backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, 
    elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.05, shadowRadius: 5, borderWidth: 1, borderColor: '#F2F2F7' 
  },
  cardLabel: { textAlign: 'center', fontSize: 14, color: '#1A1A1A', fontWeight: '500', marginBottom: 15 },
  
  otpContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  otpInput: { 
    width: 44, height: 50, borderWidth: 1, borderColor: '#E5E5EA', 
    borderRadius: 12, backgroundColor: '#F2F2F7', textAlign: 'center', 
    fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' 
  },
  otpInputActive: { borderColor: '#0066FF', backgroundColor: '#FFFFFF' },

  resendContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 5 },
  resendText: { fontSize: 13, color: '#666666' },
  resendLink: { fontSize: 13, fontWeight: 'bold', color: '#0066FF' }, 
  timerText: { textAlign: 'center', fontSize: 13, color: '#8E8E93', marginBottom: 15, height: 18 },

  verifyButton: { 
    backgroundColor: '#0066FF', borderRadius: 12, height: 48, 
    justifyContent: 'center', alignItems: 'center' 
  },
  verifyButtonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },

  scrollSpacer: { height: 80 }, 
  absoluteFooter: { position: 'absolute', bottom: 15, width: '100%', alignItems: 'center' },
  footerText: { fontSize: 13, color: '#4A4A4A', fontWeight: 'bold', letterSpacing: 0.5 }
});
