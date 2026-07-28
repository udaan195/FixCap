import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, 
  Platform, StatusBar, RefreshControl, Animated 
} from 'react-native';
import { Feather, MaterialCommunityIcons, Ionicons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useAuthStore } from '../../stores/authStore';

export default function TechnicianHome({ navigation }) {
  const { profile } = useAuthStore();
  const [address, setAddress] = useState('Fetching location...');
  const [loadingLocation, setLoadingLocation] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isSkeletonLoading, setIsSkeletonLoading] = useState(true);

  // पल्सर ऍनिमेशन (Skeleton के चमकने के लिए)
  const pulseAnim = new Animated.Value(0.3);
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0.3, duration: 800, useNativeDriver: true })
      ])
    ).start();
  }, []);

  const techName = profile?.full_name?.split(' ')[0] || 'Partner';
  const initial = techName.charAt(0).toUpperCase();

  const fetchDashboardData = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setAddress('Location permission denied');
        setLoadingLocation(false);
        setIsSkeletonLoading(false);
        return;
      }

      let loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      let geocode = await Location.reverseGeocodeAsync({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude
      });

      if (geocode.length > 0) {
        const currentAddress = `${geocode[0].city || geocode[0].district}, ${geocode[0].region}`;
        setAddress(currentAddress);
      } else {
        setAddress('Location not found');
      }
    } catch (error) {
      setAddress('Unable to fetch location');
    } finally {
      setLoadingLocation(false);
      setIsSkeletonLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchDashboardData();
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchDashboardData();
  }, []);

  // 💀 SKELETON SCREEN (जब तक डेटा लोड हो रहा है)
  if (isSkeletonLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor="#064CE5" />
        <View style={styles.headerBackground}>
          <View style={styles.headerTop}>
            <View>
              <Animated.View style={[styles.skeletonText, { width: 140, height: 20, opacity: pulseAnim }]} />
              <Animated.View style={[styles.skeletonText, { width: 100, height: 12, marginTop: 6, opacity: pulseAnim }]} />
            </View>
            <Animated.View style={[styles.skeletonAvatar, { opacity: pulseAnim }]} />
          </View>
        </View>

        <View style={styles.scrollContainer}>
          <Animated.View style={[styles.skeletonStatsCard, { opacity: pulseAnim }]} />
          <Animated.View style={[styles.skeletonSectionTitle, { opacity: pulseAnim }]} />
          <Animated.View style={[styles.skeletonJobCard, { opacity: pulseAnim }]} />
          <Animated.View style={[styles.skeletonJobCard, { opacity: pulseAnim, marginTop: 12 }]} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#064CE5" />

      {/* 🟦 THIN SLIM HEADER */}
      <View style={styles.headerBackground}>
        <View style={styles.headerTop}>
          
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Hello, {techName} 👋</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location-sharp" size={14} color="#EBF2FF" />
              {loadingLocation ? (
                <ActivityIndicator size="small" color="#FFFFFF" style={{ marginLeft: 4 }} />
              ) : (
                <Text style={styles.locationText} numberOfLines={1}>{address}</Text>
              )}
              <View style={styles.currentTag}>
                <Text style={styles.currentTagText}>Current</Text>
              </View>
            </View>
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.bellIcon} onPress={() => navigation.navigate('Notifications')}>
              <Ionicons name="notifications" size={24} color="#FFFFFF" />
              <View style={styles.badge} />
            </TouchableOpacity>

            <View style={styles.profileWrapper}>
              <TouchableOpacity style={styles.avatar}>
                <Text style={styles.avatarText}>{initial}</Text>
              </TouchableOpacity>
              <View style={styles.ratingBadge}>
                <Ionicons name="star" size={9} color="#FFFFFF" />
                <Text style={styles.ratingText}>4.8</Text>
              </View>
            </View>
          </View>

        </View>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#064CE5']} tintColor="#064CE5" />
        }
      >
        
        {/* ⬜ OVERLAPPING STATS CARD */}
        <View style={styles.statsCard}>
          <View style={styles.statCol}>
            <View style={[styles.iconBg, { backgroundColor: '#EBF2FF' }]}>
               <MaterialCommunityIcons name="clipboard-text-multiple" size={22} color="#0052FF" />
            </View>
            <Text style={styles.statLabel}>Today's</Text>
            <Text style={styles.statValue}>05</Text>
            <Text style={styles.statLink}>View all ›</Text>
          </View>

          <View style={styles.statCol}>
            <View style={[styles.iconBg, { backgroundColor: '#E0F7FA' }]}>
               <MaterialCommunityIcons name="progress-clock" size={24} color="#0097A7" />
            </View>
            <Text style={styles.statLabel}>Progress</Text>
            <Text style={styles.statValue}>02</Text>
            <Text style={styles.statLink}>View all ›</Text>
          </View>

          <View style={styles.statCol}>
            <View style={[styles.iconBg, { backgroundColor: '#E8F5E9' }]}>
               <MaterialCommunityIcons name="check-decagram" size={24} color="#2E7D32" />
            </View>
            <Text style={styles.statLabel}>Completed</Text>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLink}>View all ›</Text>
          </View>

          <View style={styles.statCol}>
            <View style={[styles.iconBg, { backgroundColor: '#FFF0F0' }]}>
               <Ionicons name="wallet" size={22} color="#D32F2F" />
            </View>
            <Text style={styles.statLabel}>Earnings</Text>
            <Text style={styles.statValue}>₹2.4k</Text>
            <Text style={styles.statLink}>Details ›</Text>
          </View>
        </View>

        {/* 📅 TODAY'S SCHEDULE */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Schedule</Text>
          <TouchableOpacity><Text style={styles.viewAllText}>View all ›</Text></TouchableOpacity>
        </View>

        <View style={styles.jobList}>
          {/* Job 1 */}
          <View style={styles.jobItem}>
            <View style={styles.jobTimeBox}>
              <Text style={styles.jobTime}>10:00</Text>
              <Text style={styles.jobAmPm}>AM</Text>
            </View>
            <View style={styles.jobIconBox}>
              <MaterialCommunityIcons name="water-boiler" size={28} color="#0052FF" />
            </View>
            <View style={styles.jobDetails}>
              <Text style={styles.jobTitle}>Water Heater Repair</Text>
              <Text style={styles.jobCustomer}>Rajesh Sharma</Text>
              <View style={styles.jobLocationRow}>
                <Ionicons name="location" size={14} color="#8E8E93" />
                <Text style={styles.jobAddress}>Green Park, Delhi</Text>
              </View>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: '#EBF2FF' }]}>
              <Text style={[styles.statusText, { color: '#0052FF' }]}>In Progress</Text>
            </View>
          </View>

          {/* Job 2 */}
          <View style={styles.jobItem}>
            <View style={styles.jobTimeBox}>
              <Text style={styles.jobTime}>01:00</Text>
              <Text style={styles.jobAmPm}>PM</Text>
            </View>
            <View style={[styles.jobIconBox, { backgroundColor: '#FFF3E0' }]}>
              <MaterialCommunityIcons name="microwave" size={28} color="#F57C00" />
            </View>
            <View style={styles.jobDetails}>
              <Text style={styles.jobTitle}>Microwave Repair</Text>
              <Text style={styles.jobCustomer}>Neha Verma</Text>
              <View style={styles.jobLocationRow}>
                <Ionicons name="location" size={14} color="#8E8E93" />
                <Text style={styles.jobAddress}>Lajpat Nagar, Delhi</Text>
              </View>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: '#FFF9E6' }]}>
              <Text style={[styles.statusText, { color: '#F5A623' }]}>Upcoming</Text>
            </View>
          </View>
        </View>

        {/* ⚡ QUICK ACTIONS */}
        <Text style={[styles.sectionTitle, { marginTop: 25 }]}>Quick Actions</Text>
        <View style={styles.quickActionsRow}>
          <TouchableOpacity style={styles.actionBtn}>
            <View style={styles.actionIconBg}><MaterialIcons name="work" size={24} color="#0052FF" /></View>
            <Text style={styles.actionText}>My Jobs</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIconBg, {backgroundColor: '#E8F5E9'}]}><FontAwesome5 name="map-marked-alt" size={20} color="#2E7D32" /></View>
            <Text style={styles.actionText}>Map</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIconBg, {backgroundColor: '#FFF3E0'}]}><Ionicons name="wallet" size={24} color="#F57C00" /></View>
            <Text style={styles.actionText}>Earnings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIconBg, {backgroundColor: '#F3E5F5'}]}><MaterialIcons name="support-agent" size={26} color="#8E24AA" /></View>
            <Text style={styles.actionText}>Support</Text>
          </TouchableOpacity>
        </View>

        {/* 📊 PERFORMANCE & REFER */}
        <View style={styles.bottomWidgetsRow}>
          <View style={styles.performanceCard}>
            <View style={styles.perfHeader}>
              <Text style={styles.perfTitle}>Performance</Text>
              <Text style={styles.perfFilter}>This Week ⌄</Text>
            </View>
            <View style={styles.perfBody}>
              <View style={styles.circleGraph}>
                <Text style={styles.circlePercent}>85%</Text>
              </View>
              <View style={styles.perfStats}>
                <Text style={styles.perfLabel}>Completed</Text>
                <Text style={styles.perfValue}>17/20</Text>
                <Text style={styles.perfLabel}>Rating</Text>
                <Text style={styles.perfStar}>⭐ 4.8</Text>
              </View>
            </View>
          </View>

          <View style={styles.referCard}>
            <Text style={styles.referTitle}>Refer & Earn</Text>
            <Text style={styles.referSub}>Refer a friend and earn rewards!</Text>
            <TouchableOpacity style={styles.referBtn}>
              <Text style={styles.referBtnText}>Refer Now</Text>
            </TouchableOpacity>
            <FontAwesome5 name="gift" size={45} color="#FFD428" style={styles.giftIcon} />
          </View>
        </View>

        {/* 🔔 NEW REQUEST ALERT */}
        <TouchableOpacity style={styles.alertBanner} activeOpacity={0.8}>
          <View style={styles.alertIconBg}>
            <MaterialIcons name="notifications-active" size={22} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1, marginLeft: 15 }}>
            <Text style={styles.alertTitle}>2 New Job Requests!</Text>
            <Text style={styles.alertSub}>Tap to view and accept</Text>
          </View>
          <Feather name="chevron-right" size={24} color="#8E8E93" />
        </TouchableOpacity>

        <View style={{ height: 110 }} /> 
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F2F4F7' },
  
  headerBackground: { 
    backgroundColor: '#064CE5', 
    paddingBottom: 8, 
    borderBottomLeftRadius: 25, 
    borderBottomRightRadius: 25, 
    elevation: 5, 
    shadowColor: '#0052FF', 
    shadowOpacity: 0.2, 
    shadowRadius: 5, 
    shadowOffset: { width: 0, height: 3 } 
  },
  headerTop: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingHorizontal: 18, 
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 8 : 10 
  },
  headerLeft: { flex: 1 },
  greeting: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 2 },
  locationRow: { flexDirection: 'row', alignItems: 'center' },
  locationText: { color: '#EBF2FF', fontSize: 12, marginLeft: 3, marginRight: 8, maxWidth: 150, fontWeight: '500' },
  currentTag: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)', borderRadius: 10, paddingHorizontal: 6, paddingVertical: 1, backgroundColor: 'rgba(255,255,255,0.1)' },
  currentTagText: { color: '#FFFFFF', fontSize: 9, fontWeight: 'bold' },
  
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  bellIcon: { marginRight: 15, position: 'relative', justifyContent: 'center' },
  badge: { position: 'absolute', top: 2, right: 2, width: 8, height: 8, borderRadius: 4, backgroundColor: '#FF3B30', borderWidth: 1, borderColor: '#064CE5' },
  profileWrapper: { alignItems: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', elevation: 3 },
  avatarText: { fontSize: 18, fontWeight: '900', color: '#064CE5' },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1A1A1A', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 10, marginTop: -10, borderWidth: 1.5, borderColor: '#064CE5' },
  ratingText: { color: '#FFFFFF', fontSize: 9, fontWeight: 'bold', marginLeft: 2 },

  scrollContainer: { paddingHorizontal: 18 },

  statsCard: { backgroundColor: '#ffffff', borderRadius: 22, flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 10, marginTop: 15, elevation: 6, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8 },
  statCol: { flex: 1, alignItems: 'center' },
  iconBg: { width: 42, height: 42, borderRadius: 21, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  statLabel: { fontSize: 11, color: '#666666', textAlign: 'center', fontWeight: '500' },
  statValue: { fontSize: 18, fontWeight: '900', color: '#1A1A1A', marginVertical: 2 },
  statLink: { fontSize: 10, color: '#0052FF', fontWeight: '600' },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 22, marginBottom: 15 },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: '#1A1A1A', letterSpacing: 0.2 },
  viewAllText: { fontSize: 13, color: '#0052FF', fontWeight: 'bold' },

  jobList: { gap: 12 },
  jobItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 18, padding: 14, elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: {width: 0, height: 2} },
  jobTimeBox: { alignItems: 'center', paddingRight: 12, borderRightWidth: 1, borderRightColor: '#F2F2F7' },
  jobTime: { fontSize: 14, fontWeight: '900', color: '#0052FF' },
  jobAmPm: { fontSize: 12, color: '#0052FF', fontWeight: '600' },
  jobIconBox: { width: 50, height: 50, borderRadius: 14, backgroundColor: '#F0F8FF', justifyContent: 'center', alignItems: 'center', marginLeft: 12 },
  jobDetails: { flex: 1, marginLeft: 12 },
  jobTitle: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 2 },
  jobCustomer: { fontSize: 12, color: '#666666', marginBottom: 3 },
  jobLocationRow: { flexDirection: 'row', alignItems: 'center' },
  jobAddress: { fontSize: 11, color: '#8E8E93', marginLeft: 3, fontWeight: '500' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 },
  statusText: { fontSize: 10, fontWeight: 'bold' },

  quickActionsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  actionBtn: { alignItems: 'center', backgroundColor: '#FFFFFF', paddingVertical: 14, paddingHorizontal: 4, borderRadius: 18, width: '23%', elevation: 2, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, shadowOffset: {width: 0, height: 2} },
  actionIconBg: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#EBF2FF', justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  actionText: { fontSize: 11, color: '#1A1A1A', fontWeight: '600' },

  bottomWidgetsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 22 },
  performanceCard: { width: '48%', backgroundColor: '#FFFFFF', borderRadius: 18, padding: 15, elevation: 2, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, shadowOffset: {width: 0, height: 2} },
  perfHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12, alignItems: 'center' },
  perfTitle: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A' },
  perfFilter: { fontSize: 10, color: '#8E8E93', fontWeight: '500' },
  perfBody: { flexDirection: 'row', alignItems: 'center' },
  circleGraph: { width: 55, height: 55, borderRadius: 27.5, borderWidth: 5, borderColor: '#0052FF', justifyContent: 'center', alignItems: 'center', borderRightColor: '#F2F2F7' },
  circlePercent: { fontSize: 13, fontWeight: '900', color: '#1A1A1A' },
  perfStats: { marginLeft: 12 },
  perfLabel: { fontSize: 10, color: '#8E8E93', fontWeight: '500' },
  perfValue: { fontSize: 14, fontWeight: '900', color: '#1A1A1A', marginBottom: 3 },
  perfStar: { fontSize: 12, fontWeight: 'bold', color: '#F5A623' },

  referCard: { width: '48%', backgroundColor: '#064CE5', borderRadius: 18, padding: 15, overflow: 'hidden', elevation: 3 },
  referTitle: { fontSize: 15, fontWeight: 'bold', color: '#FFFFFF' },
  referSub: { fontSize: 11, color: 'rgba(255,255,255,0.85)', marginTop: 4, marginBottom: 10, width: '80%', lineHeight: 15 },
  referBtn: { backgroundColor: '#1A1A1A', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  referBtnText: { color: '#FFFFFF', fontSize: 11, fontWeight: 'bold' },
  giftIcon: { position: 'absolute', bottom: -10, right: -10, opacity: 0.9, transform: [{ rotate: '-10deg' }] },

  alertBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 18, padding: 14, marginTop: 22, elevation: 3, shadowColor: '#0052FF', shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: {width: 0, height: 3}, borderWidth: 1, borderColor: '#EBF2FF' },
  alertIconBg: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FF3B30', justifyContent: 'center', alignItems: 'center' },
  alertTitle: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 1 },
  alertSub: { fontSize: 12, color: '#666666', fontWeight: '500' },

  // 💀 SKELETON STYLES
  skeletonText: { backgroundColor: '#1D5BEE', borderRadius: 6 },
  skeletonAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#1D5BEE' },
  skeletonStatsCard: { height: 90, backgroundColor: '#FFFFFF', borderRadius: 22, marginTop: 15, marginBottom: 22 },
  skeletonSectionTitle: { width: 150, height: 20, backgroundColor: '#E5E5EA', borderRadius: 6, marginBottom: 15 },
  skeletonJobCard: { height: 78, backgroundColor: '#FFFFFF', borderRadius: 18 }
});
