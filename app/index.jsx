import React from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity, 
  Platform, StatusBar, ImageBackground, Dimensions
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native'; // 👈 वापस React Navigation का इस्तेमाल
import { useAppStore } from '../stores/appStore';
import { strings } from '../constants/translations';

const { height } = Dimensions.get('window');

export default function RoleSelectionScreen() {
  const navigation = useNavigation(); // 👈 useRouter की जगह useNavigation
  
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);
  
  const t = strings[language];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <ImageBackground 
      source={require('../assets/images/splash_bg.png')} 
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea}>
        
        <TouchableOpacity style={styles.langSwitcher} onPress={toggleLanguage}>
          <MaterialCommunityIcons name="translate" size={16} color="#0066FF" style={{marginRight: 4}} />
          <Text style={styles.langText}>{language === 'en' ? 'HI' : 'EN'}</Text>
        </TouchableOpacity>

        <View style={styles.container}>
          <View style={styles.cardsContainer}>
            
            <TouchableOpacity 
              style={styles.roleCard}
              activeOpacity={0.9}
              onPress={() => navigation.navigate('LoginTech')}
            >
              <View style={[styles.roleIconBg, { backgroundColor: '#EBF2FF' }]}>
                <MaterialCommunityIcons name="account-hard-hat" size={32} color="#0066FF" />
              </View>
              <Text style={styles.roleTitle}>{t.roleTechTitle}</Text>
              <Text style={styles.roleDesc}>{t.roleTechDesc}</Text>
              
              <View style={[styles.arrowButton, { backgroundColor: '#EBF2FF' }]}>
                <Feather name="arrow-right" size={20} color="#0066FF" />
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.roleCard}
              activeOpacity={0.9}
              onPress={() => navigation.navigate('Login')}
            >
              <View style={[styles.roleIconBg, { backgroundColor: '#E1F8ED' }]}>
                <Feather name="user" size={30} color="#2ECC71" />
              </View>
              <Text style={styles.roleTitle}>{t.roleUserTitle}</Text>
              <Text style={styles.roleDesc}>{t.roleUserDesc}</Text>
              
              <View style={[styles.arrowButton, { backgroundColor: '#E1F8ED' }]}>
                <Feather name="arrow-right" size={20} color="#2ECC71" />
              </View>
            </TouchableOpacity>

          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: { flex: 1, backgroundColor: '#FAFAFA' },
  safeArea: { flex: 1, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  container: { flex: 1, paddingHorizontal: 20 },
  
  langSwitcher: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 10 : 25,
    right: 20,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    zIndex: 10,
  },
  langText: { fontSize: 13, fontWeight: 'bold', color: '#0066FF' },

  cardsContainer: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: height * 0.54 },
  roleCard: { width: '48%', backgroundColor: '#FFFFFF', borderRadius: 24, paddingVertical: 24, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'space-between', elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.08, shadowRadius: 8, borderWidth: 1, borderColor: '#F2F2F7', minHeight: 230 },
  roleIconBg: { width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  roleTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 8, textAlign: 'center' },
  roleDesc: { fontSize: 11, color: '#8E8E93', textAlign: 'center', marginBottom: 20, lineHeight: 16 },
  arrowButton: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' }
});
