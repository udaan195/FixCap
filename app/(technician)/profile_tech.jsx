import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, 
  Platform, StatusBar, ImageBackground, RefreshControl, Animated 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather, MaterialIcons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useAuthStore } from '../../stores/authStore';

export default function TechnicianProfileScreen({ navigation }) {
  const { profile, logout } = useAuthStore();
  const [address, setAddress] = useState('Fetching location...');
  const [refreshing, setRefreshing] = useState(false);
  const [isSkeletonLoading, setIsSkeletonLoading] = useState(true);

  const techName = profile?.full_name || 'Arjun Kumar';
  const techId = profile?.id ? `TECH${profile.id.slice(0, 5).toUpperCase()}` : 'TECH12345';
  const initial = techName.charAt(0).toUpperCase();

  // ós Skeleton Pulse Animation
  const pulseAnim = new Animated.Value(0.3);
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0.3, duration: 800, useNativeDriver: true })
      ])
    ).start();
  }, []);

  const fetchProfileData = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        let loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        let geocode = await Location.reverseGeocodeAsync({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude
        });
        if (geocode.length > 0) {
          setAddress(`${geocode[0].city || geocode[0].district}, ${geocode[0].region}`);
        }
      }
    } catch (error) {
      setAddress('Gurugram, Haryana');
    } finally {
      setIsSkeletonLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProfileData();
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchProfileData();
  }, []);

  // 💀 SKELETON SCREEN
  if (isSkeletonLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        <View style={styles.header}>
          <Animated.View style={[styles.skeletonText, { width: 100, height: 26, opacity: pulseAnim }]} />
          <Animated.View style={[styles.skeletonText, { width: 140, height: 14, marginTop: 6, opacity: pulseAnim }]} />
        </View>
        <View style={styles.scrollContainer}>
          <Animated.View style={[styles.skeletonCard, { height: 160, opacity: pulseAnim }]} />
          <Animated.View style={[styles.skeletonCard, { height: 90, marginTop: 15, opacity: pulseAnim }]} />
          <Animated.View style={[styles.skeletonCard, { height: 250, marginTop: 15, opacity: pulseAnim }]} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.flex1}>
      {/* 🖼️ BACKGROUND IMAGE (profile_tech.png) */}
      <ImageBackground 
        source={require('../../assets/images/profile_tech.png')} 
        style={styles.backgroundImage} 
        resizeMode="cover"
      >
        <SafeAreaView style={styles.safeArea}>
          <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

          {/* 🔝 HEADER */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Profile</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location-sharp" size={14} color="#064CE5" />
              <Text style={styles.locationText} numberOfLines={1}>{address}</Text>
              <View style={styles.currentTag}>
                <Text style={styles.currentTagText}>Current</Text>
              </View>
            </View>
          </View>

          {/* 📜 MAIN CONTENT WITH PULL TO REFRESH */}
          <ScrollView 
            contentContainerStyle={styles.scrollContainer} 
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#064CE5']} tintColor="#064CE5" />
            }
          >
            
            {/* 👤 TOP PROFILE CARD */}
            <View style={styles.profileCard}>
              <View style={styles.profileTopRow}>
                {/* Avatar with edit icon */}
                <View style={styles.avatarContainer}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{initial}</Text>
                  </View>
                  <TouchableOpacity style={styles.editAvatarBtn}>
                    <MaterialIcons name="edit" size={14} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>

                <View style={styles.profileInfo}>
                  <View style={styles.nameRow}>
                    <Text style={styles.profileName}>{techName}</Text>
                    <MaterialIcons name="verified" size={18} color="#0052FF" style={{ marginLeft: 4 }} />
                  </View>
                  <Text style={styles.techId}>Technician ID: {techId}</Text>
                  
                  <View style={styles.ratingRow}>
                    <Ionicons name="star" size={14} color="#0052FF" />
                    <Text style={styles.ratingText}>4.8</Text>
                    <Text style={styles.reviewsText}>(128 Reviews)</Text>
                  </View>

                  {/* 🟢 Green Verified Status Tag */}
                  <View style={styles.greenVerifiedTag}>
                    <View style={styles.greenDot} />
                    <Text style={styles.greenVerifiedText}>Verified Partner</Text>
                  </View>
                </View>
              </View>

              <View style={styles.divider} />

              {/* 📊 STATS 3 COLUMNS */}
              <View style={styles.statsRow}>
                <View style={styles.statCol}>
                  <View style={styles.statIconBg}><MaterialCommunityIcons name="briefcase-outline" size={18} color="#0052FF" /></View>
                  <Text style={styles.statLabel}>Total Orders</Text>
                  <Text style={styles.statValue}>128</Text>
                  <Text style={styles.statLink}>View Details ›</Text>
                </View>

                <View style={styles.statDivider} />

                <View style={styles.statCol}>
                  <View style={[styles.statIconBg, { backgroundColor: '#E0F7FA' }]}><MaterialCommunityIcons name="trophy-outline" size={18} color="#0097A7" /></View>
                  <Text style={styles.statLabel}>Completed</Text>
                  <Text style={styles.statValue}>110</Text>
                  <Text style={styles.statLink}>View Details ›</Text>
                </View>

                <View style={styles.statDivider} />

                <View style={styles.statCol}>
                  <View style={[styles.statIconBg, { backgroundColor: '#FFF9C4' }]}><Ionicons name="star-outline" size={18} color="#F57C00" /></View>
                  <Text style={styles.statLabel}>Rating</Text>
                  <Text style={styles.statValue}>4.8</Text>
                  <Text style={styles.statLink}>View Details ›</Text>
                </View>
              </View>
            </View>

            {/* 💰 WALLET CARD */}
            <View style={styles.walletCard}>
              <View style={styles.walletLeft}>
                <View style={styles.walletIconBg}>
                  <Ionicons name="wallet" size={24} color="#0052FF" />
                </View>
                <View style={{ marginLeft: 12 }}>
                  <Text style={styles.walletLabel}>Wallet Balance</Text>
                  <Text style={styles.walletAmount}>₹2,450.00</Text>
                  <TouchableOpacity>
                    <Text style={styles.walletLink}>View Earnings ›</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <TouchableOpacity style={styles.withdrawBtn}>
                <Text style={styles.withdrawBtnText}>Withdraw</Text>
              </TouchableOpacity>
            </View>

            {/* ⚙️ MENU OPTIONS LIST */}
            <View style={styles.menuCard}>
              
              <TouchableOpacity style={styles.menuItem}>
                <View style={[styles.menuIconBg, { backgroundColor: '#EBF2FF' }]}><Feather name="user" size={18} color="#0052FF" /></View>
                <View style={styles.menuTextCol}>
                  <Text style={styles.menuTitle}>Personal Information</Text>
                  <Text style={styles.menuSub}>View and edit your details</Text>
                </View>
                <Feather name="chevron-right" size={20} color="#C7C7CC" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem}>
                <View style={[styles.menuIconBg, { backgroundColor: '#E0F7FA' }]}><Feather name="file-text" size={18} color="#0097A7" /></View>
                <View style={styles.menuTextCol}>
                  <Text style={styles.menuTitle}>Documents</Text>
                  <Text style={styles.menuSub}>Manage your documents</Text>
                </View>
                <Feather name="chevron-right" size={20} color="#C7C7CC" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem}>
                <View style={[styles.menuIconBg, { backgroundColor: '#FFF3E0' }]}><Feather name="settings" size={18} color="#F57C00" /></View>
                <View style={styles.menuTextCol}>
                  <Text style={styles.menuTitle}>Settings</Text>
                  <Text style={styles.menuSub}>App preferences and settings</Text>
                </View>
                <Feather name="chevron-right" size={20} color="#C7C7CC" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem}>
                <View style={[styles.menuIconBg, { backgroundColor: '#F3E5F5' }]}><Feather name="headphones" size={18} color="#8E24AA" /></View>
                <View style={styles.menuTextCol}>
                  <Text style={styles.menuTitle}>Help & Support</Text>
                  <Text style={styles.menuSub}>Get help and support</Text>
                </View>
                <Feather name="chevron-right" size={20} color="#C7C7CC" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem}>
                <View style={[styles.menuIconBg, { backgroundColor: '#E8F5E9' }]}><Feather name="shield" size={18} color="#2E7D32" /></View>
                <View style={styles.menuTextCol}>
                  <Text style={styles.menuTitle}>Privacy Policy</Text>
                  <Text style={styles.menuSub}>Read our privacy policy</Text>
                </View>
                <Feather name="chevron-right" size={20} color="#C7C7CC" />
              </TouchableOpacity>

              {/* 🚪 LOGOUT BUTTON */}
              <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0 }]} onPress={logout}>
                <View style={[styles.menuIconBg, { backgroundColor: '#FFF0F0' }]}><Feather name="log-out" size={18} color="#D32F2F" /></View>
                <View style={styles.menuTextCol}>
                  <Text style={[styles.menuTitle, { color: '#D32F2F' }]}>Logout</Text>
                  <Text style={styles.menuSub}>Sign out from your account</Text>
                </View>
                <Feather name="chevron-right" size={20} color="#C7C7CC" />
              </TouchableOpacity>

            </View>

            <View style={styles.scrollSpacer} />
          </ScrollView>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  backgroundImage: { flex: 1, width: '100%', height: '100%' },
  safeArea: { flex: 1 },
  
  header: { 
    paddingHorizontal: 20, 
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 10,
    paddingBottom: 10 
  },
  headerTitle: { fontSize: 26, fontWeight: '900', color: '#1A1A1A' },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  locationText: { color: '#4A4A4A', fontSize: 13, marginLeft: 4, marginRight: 8, fontWeight: '500' },
  currentTag: { borderWidth: 1, borderColor: '#064CE5', borderRadius: 10, paddingHorizontal: 6, paddingVertical: 1, backgroundColor: 'rgba(6,76,229,0.08)' },
  currentTagText: { color: '#064CE5', fontSize: 9, fontWeight: 'bold' },

  scrollContainer: { paddingHorizontal: 16, paddingBottom: 40 },

  // Profile Card
  profileCard: { backgroundColor: '#FFFFFF', borderRadius: 24, padding: 18, marginTop: 10, elevation: 6, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } },
  profileTopRow: { flexDirection: 'row', alignItems: 'flex-start' },
  avatarContainer: { position: 'relative' },
  avatar: { width: 75, height: 75, borderRadius: 37.5, backgroundColor: '#EBF2FF', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#064CE5' },
  avatarText: { fontSize: 32, fontWeight: '900', color: '#064CE5' },
  editAvatarBtn: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#064CE5', width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FFFFFF' },
  
  profileInfo: { flex: 1, marginLeft: 14 },
  nameRow: { flexDirection: 'row', alignItems: 'center' },
  profileName: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  techId: { fontSize: 12, color: '#8E8E93', marginTop: 2, fontWeight: '500' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  ratingText: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A', marginLeft: 4 },
  reviewsText: { fontSize: 12, color: '#8E8E93', marginLeft: 4 },

  // Green Verified Tag
  greenVerifiedTag: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F5E9', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, alignSelf: 'flex-start', marginTop: 6 },
  greenDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#2E7D32', marginRight: 5 },
  greenVerifiedText: { fontSize: 10, fontWeight: 'bold', color: '#2E7D32' },

  divider: { height: 1, backgroundColor: '#F2F2F7', marginVertical: 15 },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statCol: { flex: 1, alignItems: 'center' },
  statIconBg: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#EBF2FF', justifyContent: 'center', alignItems: 'center', marginBottom: 4 },
  statLabel: { fontSize: 10, color: '#8E8E93', textAlign: 'center' },
  statValue: { fontSize: 16, fontWeight: '900', color: '#1A1A1A', marginVertical: 2 },
  statLink: { fontSize: 10, color: '#0052FF', fontWeight: '600' },
  statDivider: { width: 1, height: 40, backgroundColor: '#F2F2F7' },

  // Wallet Card
  walletCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, marginTop: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'between', elevation: 4, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
  walletLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  walletIconBg: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#EBF2FF', justifyContent: 'center', alignItems: 'center' },
  walletLabel: { fontSize: 12, color: '#8E8E93', fontWeight: '500' },
  walletAmount: { fontSize: 18, fontWeight: '900', color: '#1A1A1A', marginVertical: 2 },
  walletLink: { fontSize: 11, color: '#0052FF', fontWeight: '600' },
  withdrawBtn: { backgroundColor: '#0052FF', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, elevation: 2 },
  withdrawBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: 'bold' },

  // Menu Card
  menuCard: { backgroundColor: '#FFFFFF', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 6, marginTop: 15, elevation: 4, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F2F2F7' },
  menuIconBg: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  menuTextCol: { flex: 1 },
  menuTitle: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A' },
  menuSub: { fontSize: 11, color: '#8E8E93', marginTop: 1 },

  scrollSpacer: { height: 100 },

  // Skeleton Styles
  skeletonText: { backgroundColor: '#E5E5EA', borderRadius: 6 },
  skeletonCard: { backgroundColor: '#FFFFFF', borderRadius: 20 }
});
