import React, { useState, useEffect } from 'react'; // 👈 useEffect इम्पोर्ट किया
import { 
  View, Text, TextInput, StyleSheet, TouchableOpacity, 
  ImageBackground, KeyboardAvoidingView, Platform, ScrollView, Keyboard, ActivityIndicator
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

import { validatePhone, validateName, validateEmail } from '../../utils/validators';
import { strings } from '../../constants/translations';
import { useAppStore } from '../../stores/appStore';
import { useAuthStore } from '../../stores/authStore'; 

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [referral, setReferral] = useState('');

  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [loading, setLoading] = useState(false); 

  const { language, setLanguage } = useAppStore();
  const t = strings[language]; 
  const { registerWithOtp, setTempRegData, user } = useAuthStore(); // 👈 user निकाला

  // 🚀 नया गार्ड: अगर यूज़र पहले से लॉगिन है, तो सीधे होम पर भेजें
  useEffect(() => {
    if (user) {
      navigation.replace('CustomerHome');
    }
  }, [user]);

  const handleRegister = async () => {
    Keyboard.dismiss();
    let isValid = true;

    if (validateName(name) === 'invalid') {
      setNameError(t.errNameInvalid);
      isValid = false;
    }

    if (validateEmail(email) === 'invalid' || validateEmail(email) === 'empty') {
      setEmailError(t.errEmailInvalid);
      isValid = false;
    }

    const phoneCheck = validatePhone(phone);
    if (phoneCheck === 'empty') {
      setPhoneError(t.errPhoneEmpty);
      isValid = false;
    } else if (phoneCheck === 'invalid') {
      setPhoneError(t.errPhoneInvalid);
      isValid = false;
    }

    if (isValid) {
      setNameError('');
      setEmailError('');
      setPhoneError('');
      
      setLoading(true);
      setTempRegData({ fullName: name, email: email });

      const { error } = await registerWithOtp(phone, 'customer');
      setLoading(false);

      if (error) {
        // 🚀 Alert की जगह सीधे इनपुट के नीचे लाल रंग में एरर दिखाएँ!
        setPhoneError(error.message);
        return;
      }

      navigation.navigate('OTP', { phone, isRegister: true });
    }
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
            
            <View style={styles.headerContainer}>
              <View style={styles.logoCircle}>
                <Text style={styles.logoText}>FC</Text>
              </View>
              <Text style={styles.title}>{t.createAccount}</Text>
              <Text style={styles.subtitle}>{t.registerSubtitle}</Text>
            </View>

            <View style={styles.card}>
              
              <View style={[styles.inputContainer, nameError ? styles.inputErrorBorder : null]}>
                <Feather name="user" size={18} color={nameError ? "#FF3B30" : "#8E8E93"} style={styles.icon} />
                <TextInput style={styles.input} placeholder={t.fullName} placeholderTextColor="#8E8E93" value={name} onChangeText={(val) => { setName(val); if(nameError) setNameError(''); }} />
              </View>
              {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

              <View style={[styles.inputContainer, emailError ? styles.inputErrorBorder : null]}>
                <Feather name="mail" size={18} color={emailError ? "#FF3B30" : "#8E8E93"} style={styles.icon} />
                <TextInput style={styles.input} placeholder={t.email} keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#8E8E93" value={email} onChangeText={(val) => { setEmail(val); if(emailError) setEmailError(''); }} />
              </View>
              {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

              <View style={[styles.inputContainer, phoneError ? styles.inputErrorBorder : null]}>
                <Feather name="smartphone" size={18} color={phoneError ? "#FF3B30" : "#8E8E93"} style={styles.icon} />
                <TextInput style={styles.input} placeholder={t.mobilePlaceholder} keyboardType="phone-pad" maxLength={10} placeholderTextColor="#8E8E93" value={phone} onChangeText={(val) => { const formatted = val.replace(/[^0-9]/g, ''); setPhone(formatted); if(phoneError) setPhoneError(''); }} />
              </View>
              {/* 🚀 एरर यहीं दिखेगा */}
              {phoneError ? <Text style={styles.errorText}>{phoneError}</Text> : null}

              <View style={styles.inputContainer}>
                <MaterialCommunityIcons name="ticket-percent-outline" size={18} color="#8E8E93" style={styles.icon} />
                <TextInput style={styles.input} placeholder={t.referralCode} autoCapitalize="characters" placeholderTextColor="#8E8E93" value={referral} onChangeText={setReferral} />
              </View>

              <TouchableOpacity style={styles.registerButton} onPress={handleRegister} disabled={loading}>
                {loading ? <ActivityIndicator color="#1A1A1A" /> : <Text style={styles.registerButtonText}>{t.registerBtn}</Text>}
              </TouchableOpacity>

              <TouchableOpacity style={styles.bottomLink} onPress={() => navigation.goBack()}>
                <Text style={styles.bottomLinkText}>{t.alreadyHaveAccount}<Text style={styles.highlightText}>{t.loginText}</Text></Text>
              </TouchableOpacity>
            </View>
            <View style={styles.scrollSpacer} />
          </ScrollView>
        </KeyboardAvoidingView>
        <View style={styles.absoluteFooter}><Text style={styles.footerText}>🇮🇳 Made with ❤️ in India 🇮🇳</Text></View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 }, background: { flex: 1, width: '100%', height: '100%' }, scrollContainer: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 20 }, langToggle: { position: 'absolute', top: 50, right: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF9E6', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#FFD428', zIndex: 10 }, langText: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A' }, headerContainer: { alignItems: 'center', marginTop: 40, marginBottom: 15 }, logoCircle: { width: 65, height: 65, borderRadius: 32.5, backgroundColor: '#FFD428', justifyContent: 'center', alignItems: 'center', elevation: 5 }, logoText: { fontSize: 30, fontWeight: '900', color: '#1A1A1A', letterSpacing: -1 }, title: { fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginTop: 10 }, subtitle: { fontSize: 14, color: '#8E8E93', marginTop: 2 }, card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 15, elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 10 }, inputContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 10, paddingHorizontal: 12, height: 48, backgroundColor: '#FAFAFA', marginBottom: 10 }, inputErrorBorder: { borderColor: '#FF3B30', backgroundColor: '#FFF0F0' }, icon: { marginRight: 8 }, input: { flex: 1, fontSize: 15, color: '#1A1A1A' }, errorText: { color: '#FF3B30', fontSize: 11, marginBottom: 10, marginLeft: 5, marginTop: -5 }, registerButton: { backgroundColor: '#FFD428', borderRadius: 10, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 5, marginBottom: 15 }, registerButtonText: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' }, bottomLink: { alignItems: 'center' }, bottomLinkText: { fontSize: 14, color: '#1A1A1A' }, highlightText: { color: '#FFD428', fontWeight: 'bold' }, scrollSpacer: { height: 120 }, absoluteFooter: { position: 'absolute', bottom: 20, width: '100%', alignItems: 'center' }, footerText: { fontSize: 14, color: '#1A1A1A', fontWeight: '500' }
});
