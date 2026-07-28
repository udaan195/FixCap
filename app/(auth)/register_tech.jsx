import React, { useState, useEffect } from 'react';
import { 
  View, Text, TextInput, StyleSheet, TouchableOpacity, 
  ImageBackground, KeyboardAvoidingView, Platform, ScrollView, 
  Keyboard, ActivityIndicator, Modal 
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

import { validatePhone, validateName, validateEmail } from '../../utils/validators';
import { strings } from '../../constants/translations';
import { useAppStore } from '../../stores/appStore';
import { useAuthStore } from '../../stores/authStore'; 

// 🚀 यहाँ आप अपनी सर्विस कैटेगरी (Skills) डाल सकते हैं
const SKILLS_LIST = [
  "AC Repair & Service",
  "Washing Machine Repair",
  "Refrigerator Repair",
  "Plumbing",
  "Electrical Setup & Repair",
  "Carpentry",
  "House Cleaning",
  "Pest Control",
  "RO Water Purifier",
  "Geyser Repair"
];

export default function RegisterTechScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [skill, setSkill] = useState('');
  const [experience, setExperience] = useState('');

  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  
  const [loading, setLoading] = useState(false); 
  const [showSkillModal, setShowSkillModal] = useState(false); // 🚀 ड्रॉपडाउन खोलने के लिए स्टेट

  const { language, setLanguage } = useAppStore();
  const t = strings[language]; 
  const { registerWithOtp, setTempRegData, user, profile } = useAuthStore(); 

  useEffect(() => {
    if (user && (profile?.role === 'technician' || profile?.role === 'both')) {
      navigation.replace('TechnicianHome');
    }
  }, [user, profile]);

  const handleRegister = async () => {
    Keyboard.dismiss();
    let isValid = true;

    if (validateName(name) === 'invalid') {
      setNameError(t.errNameInvalid || "Invalid name");
      isValid = false;
    }

    if (validateEmail(email) === 'invalid' || validateEmail(email) === 'empty') {
      setEmailError(t.errEmailInvalid || "Invalid email");
      isValid = false;
    }

    const phoneCheck = validatePhone(phone);
    if (phoneCheck === 'empty') {
      setPhoneError(t.errPhoneEmpty || "Phone number is required");
      isValid = false;
    } else if (phoneCheck === 'invalid') {
      setPhoneError(t.errPhoneInvalid || "Invalid phone number");
      isValid = false;
    }

    if (isValid) {
      setNameError('');
      setEmailError('');
      setPhoneError('');
      
      setLoading(true);
      
      setTempRegData({ fullName: name, email: email, skill: skill, experience: experience });

      const { error } = await registerWithOtp(phone, 'technician');
      setLoading(false);

      if (error) {
        setPhoneError(error.message);
        return;
      }

      navigation.navigate('OtpTech', { phone, isRegister: true });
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
            
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Feather name="arrow-left" size={24} color="#1A1A1A" />
            </TouchableOpacity>

            <View style={styles.headerContainer}>
              <Text style={styles.title}>Become a Partner</Text>
              <Text style={styles.subtitle}>Register to start earning</Text>
            </View>

            <View style={styles.card}>
              
              <View style={[styles.inputContainer, nameError ? styles.inputErrorBorder : null]}>
                <Feather name="user" size={18} color={nameError ? "#FF3B30" : "#8E8E93"} style={styles.icon} />
                <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#8E8E93" value={name} onChangeText={(val) => { setName(val); if(nameError) setNameError(''); }} />
              </View>
              {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

              <View style={[styles.inputContainer, emailError ? styles.inputErrorBorder : null]}>
                <Feather name="mail" size={18} color={emailError ? "#FF3B30" : "#8E8E93"} style={styles.icon} />
                <TextInput style={styles.input} placeholder="Email ID" keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#8E8E93" value={email} onChangeText={(val) => { setEmail(val); if(emailError) setEmailError(''); }} />
              </View>
              {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

              <View style={[styles.inputContainer, phoneError ? styles.inputErrorBorder : null]}>
                <Feather name="smartphone" size={18} color={phoneError ? "#FF3B30" : "#8E8E93"} style={styles.icon} />
                <TextInput style={styles.input} placeholder="Mobile Number" keyboardType="phone-pad" maxLength={10} placeholderTextColor="#8E8E93" value={phone} onChangeText={(val) => { const formatted = val.replace(/[^0-9]/g, ''); setPhone(formatted); if(phoneError) setPhoneError(''); }} />
              </View>
              {phoneError ? <Text style={styles.errorText}>{phoneError}</Text> : null}

              {/* 🚀 Skill Dropdown Button */}
              <TouchableOpacity 
                style={styles.inputContainer} 
                onPress={() => setShowSkillModal(true)}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons name="tools" size={18} color="#8E8E93" style={styles.icon} />
                <Text style={[styles.input, { color: skill ? '#1A1A1A' : '#8E8E93', paddingTop: Platform.OS === 'ios' ? 0 : 2 }]}>
                  {skill || "Select Your Skill"}
                </Text>
                <Feather name="chevron-down" size={20} color="#8E8E93" />
              </TouchableOpacity>

              <View style={styles.inputContainer}>
                <MaterialCommunityIcons name="timer-sand" size={18} color="#8E8E93" style={styles.icon} />
                <TextInput style={styles.input} placeholder="Experience (e.g. 2 Years)" placeholderTextColor="#8E8E93" value={experience} onChangeText={setExperience} />
              </View>

              <TouchableOpacity style={styles.registerButton} onPress={handleRegister} disabled={loading}>
                {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.registerButtonText}>Register as Partner</Text>}
              </TouchableOpacity>

              <TouchableOpacity style={styles.bottomLink} onPress={() => navigation.goBack()}>
                <Text style={styles.bottomLinkText}>Already registered? <Text style={styles.highlightText}>Login Here</Text></Text>
              </TouchableOpacity>

            </View>
            <View style={styles.scrollSpacer} />
          </ScrollView>
        </KeyboardAvoidingView>

        {/* 🚀 Skill Selection Modal */}
        <Modal visible={showSkillModal} transparent={true} animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Select Your Skill</Text>
              <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 300 }}>
                {SKILLS_LIST.map((item, index) => (
                  <TouchableOpacity 
                    key={index} 
                    style={styles.modalItem}
                    onPress={() => { 
                      setSkill(item); 
                      setShowSkillModal(false); 
                    }}
                  >
                    <Text style={[styles.modalItemText, skill === item && styles.modalItemTextActive]}>
                      {item}
                    </Text>
                    {skill === item && <Feather name="check" size={18} color="#0066FF" />}
                  </TouchableOpacity>
                ))}
              </ScrollView>
              <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setShowSkillModal(false)}>
                <Text style={styles.modalCloseText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 }, 
  background: { flex: 1, width: '100%', height: '100%', backgroundColor: '#FAFAFA' }, 
  scrollContainer: { flexGrow: 1, paddingHorizontal: 20 }, 
  langToggle: { position: 'absolute', top: 50, right: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#0066FF', zIndex: 10, elevation: 2 }, 
  langText: { fontSize: 13, fontWeight: 'bold', color: '#0066FF' }, 
  backButton: { marginTop: Platform.OS === 'ios' ? 50 : 40, alignSelf: 'flex-start', padding: 5, marginBottom: 10, backgroundColor: '#FFFFFF', borderRadius: 12, elevation: 2 }, 
  headerContainer: { alignItems: 'flex-start', marginTop: 10, marginBottom: 20 }, 
  title: { fontSize: 26, fontWeight: 'bold', color: '#1A1A1A' }, 
  subtitle: { fontSize: 15, color: '#8E8E93', marginTop: 4 }, 
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, elevation: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, borderWidth: 1, borderColor: '#F2F2F7' }, 
  inputContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12, paddingHorizontal: 12, height: 50, backgroundColor: '#FAFAFA', marginBottom: 12 }, 
  inputErrorBorder: { borderColor: '#FF3B30', backgroundColor: '#FFF0F0' }, 
  icon: { marginRight: 10 }, 
  input: { flex: 1, fontSize: 15, color: '#1A1A1A' }, 
  errorText: { color: '#FF3B30', fontSize: 11, marginBottom: 12, marginLeft: 5, marginTop: -6 }, 
  registerButton: { backgroundColor: '#0066FF', borderRadius: 12, height: 55, justifyContent: 'center', alignItems: 'center', marginTop: 10, marginBottom: 20 }, 
  registerButtonText: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' }, 
  bottomLink: { alignItems: 'center' }, 
  bottomLinkText: { fontSize: 14, color: '#1A1A1A' }, 
  highlightText: { color: '#0066FF', fontWeight: 'bold' }, 
  scrollSpacer: { height: 100 },

  // 🚀 Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 25, borderTopRightRadius: 25, padding: 25, maxHeight: '80%' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 15, textAlign: 'center' },
  modalItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F2F2F7' },
  modalItemText: { fontSize: 16, color: '#4A4A4A' },
  modalItemTextActive: { color: '#0066FF', fontWeight: 'bold' },
  modalCloseBtn: { marginTop: 20, backgroundColor: '#F2F2F7', borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center' },
  modalCloseText: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' }
});
