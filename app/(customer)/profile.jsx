import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, 
  TextInput, Alert, Platform, StatusBar, RefreshControl, ImageBackground 
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuthStore } from '../../stores/authStore';
import { supabase } from '../../services/supabase';
import Skeleton from '../../components/Skeleton'; 

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useAuthStore();
  
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    if (!user) return;
    try {
      setPhone(user.phone || '');
      setEmail(user.email || 'customer@fixcap.com'); // अगर ईमेल नहीं है तो डमी दिखाएंगे

      const { data, error } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', user.id)
        .single();

      if (data) {
        setName(data.full_name || '');
      }
    } catch (error) {
      console.error("Profile fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchProfile();
    setRefreshing(false);
  };

  const handleSaveProfile = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "नाम खाली नहीं हो सकता!");
      return;
    }
    
    setSaving(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .upsert({ id: user.id, full_name: name });

      if (error) throw error;
      
      Alert.alert("Success", "आपकी प्रोफाइल अपडेट हो गई है! 🎉");
      setIsEditing(false);
    } catch (error) {
      Alert.alert("Error", "प्रोफाइल अपडेट नहीं हो सकी।");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "क्या आप पक्का लॉगआउट करना चाहते हैं?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Log Out", 
          style: "destructive",
          onPress: async () => {
            await logout();
          }
        }
      ]
    );
  };

  return (
    // 👇 यहाँ हमने आपकी Background Image लगा दी है
    <ImageBackground 
      source={require('../../assets/images/profile_bg.png')} 
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea}>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={{ width: 24 }} /> {/* Spacer for centering */}
          <Text style={styles.headerTitle}>Customer Profile</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
            <Feather name="bell" size={24} color="#1A1A1A" />
            <View style={styles.badge} />
          </TouchableOpacity>
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContainer} 
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#FFD428"]} />}
        >
          
          {/* Avatar & Info Section */}
          {loading && !refreshing ? (
            <View style={styles.profileSection}>
              <Skeleton width={110} height={110} borderRadius={55} style={{ marginBottom: 15 }} />
              <Skeleton width={150} height={25} borderRadius={5} style={{ marginBottom: 10 }} />
              <Skeleton width={120} height={20} borderRadius={10} style={{ marginBottom: 15 }} />
              <Skeleton width={140} height={15} borderRadius={5} style={{ marginBottom: 5 }} />
              <Skeleton width={180} height={15} borderRadius={5} />
            </View>
          ) : (
            <View style={styles.profileSection}>
              <View style={styles.avatarWrapper}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{name ? name.charAt(0).toUpperCase() : 'U'}</Text>
                </View>
                {/* Edit Pencil Icon */}
                <TouchableOpacity style={styles.editIconBadge} onPress={() => setIsEditing(!isEditing)}>
                  <Feather name={isEditing ? "x" : "edit-2"} size={14} color="#1A1A1A" />
                </TouchableOpacity>
              </View>

              <Text style={styles.profileName}>{name || 'User Name'}</Text>
              
              <View style={styles.verifiedBadge}>
                <MaterialCommunityIcons name="check-decagram" size={16} color="#F5A623" />
                <Text style={styles.verifiedText}>Verified Customer</Text>
              </View>

              <View style={styles.contactRow}>
                <Feather name="phone" size={14} color="#666" />
                <Text style={styles.contactText}>+{phone}</Text>
              </View>
              <View style={styles.contactRow}>
                <Feather name="mail" size={14} color="#666" />
                <Text style={styles.contactText}>{email}</Text>
              </View>
            </View>
          )}

          {/* Conditional Rendering: Edit Form OR (Stats + Menu) */}
          {isEditing ? (
            <View style={styles.editCard}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="अपना नाम लिखें"
                placeholderTextColor="#8E8E93"
              />
              <Text style={styles.inputLabel}>Phone Number (Read Only)</Text>
              <TextInput style={[styles.input, styles.inputDisabled]} value={`+${phone}`} editable={false} />
              
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile} disabled={saving}>
                <Text style={styles.saveButtonText}>{saving ? "Saving..." : "Save Details"}</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              {/* Stats Card */}
              <View style={styles.statsCard}>
                <StatItem icon="shopping-bag" value="24" label="Total Bookings" color="#F5A623" />
                <StatItem icon="check-circle" value="16" label="Completed" color="#F5A623" />
                <StatItem icon="clock" value="06" label="In Progress" color="#F5A623" />
                <StatItem icon="star" value="4.9" label="Rating" color="#F5A623" />
              </View>

              {/* Menu Card */}
              <View style={styles.menuCard}>
                <MenuOption icon="calendar" title="My Bookings" color="#F5A623" />
                <MenuOption icon="bookmark" title="Saved Services" color="#F5A623" />
                <MenuOption icon="map-pin" title="Addresses" color="#F5A623" />
                <MenuOption icon="credit-card" title="Payment Methods" color="#F5A623" />
                
                {/* Wallet has a trailing balance component */}
                <MenuOption icon="briefcase" title="Wallet" color="#F5A623" trailing={<Text style={styles.walletText}>₹1,250</Text>} />
                
                <MenuOption icon="file-text" title="Invoices" color="#F5A623" />
                <MenuOption icon="headphones" title="Help & Support" color="#F5A623" />
                <MenuOption icon="settings" title="Settings" color="#F5A623" />
                
                <MenuOption icon="log-out" title="Logout" color="#FF3B30" hideChevron isLogout onPress={handleLogout} />
              </View>
            </>
          )}

        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

// --- Reusable Components ---

function StatItem({ icon, value, label, color }) {
  return (
    <View style={styles.statItem}>
      <Feather name={icon} size={22} color={color} style={{ marginBottom: 5 }} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function MenuOption({ icon, title, color, trailing, hideChevron, isLogout, onPress }) {
  return (
    <TouchableOpacity style={styles.menuOption} onPress={onPress}>
      <View style={styles.menuOptionLeft}>
        <Feather name={icon} size={20} color={color} style={styles.menuIcon} />
        <Text style={[styles.menuTitle, isLogout && { color: '#FF3B30' }]}>{title}</Text>
      </View>
      <View style={styles.menuOptionRight}>
        {trailing}
        {!hideChevron && <Feather name="chevron-right" size={20} color="#8E8E93" style={{ marginLeft: 10 }} />}
      </View>
    </TouchableOpacity>
  );
}

// --- Styles ---

const styles = StyleSheet.create({
  backgroundImage: { flex: 1, backgroundColor: '#FAFAFA' },
  safeArea: { flex: 1, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 15, paddingBottom: 10 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  badge: { position: 'absolute', top: 0, right: 2, backgroundColor: '#FF3B30', width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: '#FFF' },

  scrollContainer: { paddingHorizontal: 20, paddingBottom: 120 },

  profileSection: { alignItems: 'center', marginTop: 10, marginBottom: 25 },
  avatarWrapper: { position: 'relative', marginBottom: 15 },
  avatar: { width: 110, height: 110, borderRadius: 55, backgroundColor: '#FFC107', justifyContent: 'center', alignItems: 'center', borderWidth: 4, borderColor: '#FFFFFF', elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10 },
  avatarText: { fontSize: 45, fontWeight: 'bold', color: '#1A1A1A' },
  editIconBadge: { position: 'absolute', bottom: 0, right: 5, backgroundColor: '#FFFFFF', width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4 },
  
  profileName: { fontSize: 22, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 6 },
  verifiedBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF9E6', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20, marginBottom: 12 },
  verifiedText: { fontSize: 12, fontWeight: '600', color: '#1A1A1A', marginLeft: 4 },
  
  contactRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  contactText: { fontSize: 14, color: '#666666', marginLeft: 8 },

  statsCard: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, marginBottom: 20, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5 },
  statItem: { alignItems: 'center', flex: 1 },
  statValue: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 2 },
  statLabel: { fontSize: 11, color: '#8E8E93', textAlign: 'center' },

  menuCard: { backgroundColor: '#FFFFFF', borderRadius: 20, paddingHorizontal: 15, paddingVertical: 5, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5 },
  menuOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F2F2F7' },
  menuOptionLeft: { flexDirection: 'row', alignItems: 'center' },
  menuIcon: { marginRight: 15, opacity: 0.8 },
  menuTitle: { fontSize: 15, color: '#1A1A1A', fontWeight: '500' },
  menuOptionRight: { flexDirection: 'row', alignItems: 'center' },
  walletText: { fontSize: 13, fontWeight: 'bold', color: '#F5A623', backgroundColor: '#FFF9E6', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },

  editCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5 },
  inputLabel: { fontSize: 13, color: '#8E8E93', marginBottom: 8, marginLeft: 5, fontWeight: '500' },
  input: { backgroundColor: '#FAFAFA', borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12, paddingHorizontal: 15, height: 55, fontSize: 16, color: '#1A1A1A', marginBottom: 20 },
  inputDisabled: { backgroundColor: '#F2F2F7', color: '#8E8E93' },
  saveButton: { backgroundColor: '#FFD428', height: 55, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  saveButtonText: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
});
