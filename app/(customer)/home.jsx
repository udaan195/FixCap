import React, { useEffect, useState, useCallback } from 'react';
import { 
  View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, 
  Platform, StatusBar, RefreshControl, Image 
} from 'react-native';
import { Feather, MaterialCommunityIcons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import * as Location from 'expo-location'; 
import { supabase } from '../../services/supabase'; // 👈 अपना Supabase पाथ चेक कर लें
import { useAuthStore } from '../../stores/authStore';
import Skeleton from '../../components/Skeleton'; 

export default function CustomerHome({ navigation }) {
  const { profile } = useAuthStore(); // 🚀 AuthStore से असली यूज़र डेटा
  
  const [currentLocation, setCurrentLocation] = useState('Detecting location...');
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // 🚀 Live Data States
  const [recentServices, setRecentServices] = useState([]);
  const [activeBanners, setActiveBanners] = useState([]);

  // असली यूज़र का नाम
  const userName = profile?.full_name?.split(' ')[0] || 'User';

  const fetchRealData = async () => {
    setIsLoading(true);
    try {
      // 1. Fetch Customer's Orders (Live Data)
      const { data: ordersData, error: ordersError } = await supabase
        .from('orders')
        .select(`id, status, scheduled_time, services (name, icon_name)`)
        .eq('customer_phone', profile?.phone) // उसी कस्टमर के ऑर्डर्स जिसका नंबर लॉगिन है
        .order('created_at', { ascending: false })
        .limit(4);

      if (!ordersError && ordersData) {
        setRecentServices(ordersData);
      }

      // 2. Fetch Active Dynamic Banners
      const { data: bannersData, error: bannersError } = await supabase
        .from('banners')
        .select('*')
        .eq('is_active', true);

      if (!bannersError && bannersData) {
        setActiveBanners(bannersData);
      }

    } catch (error) {
      console.log('Error fetching home data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getUserLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setCurrentLocation('Gurugram, Haryana'); 
        return;
      }
      let location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      let address = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (address.length > 0) {
        const city = address[0].city || address[0].district || 'Gurugram';
        const state = address[0].region || 'Haryana';
        setCurrentLocation(`${city}, ${state}`);
      }
    } catch (error) {
      setCurrentLocation('Gurugram, Haryana'); 
    }
  };

  useEffect(() => {
    fetchRealData();
    getUserLocation(); 
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchRealData();
    await getUserLocation();
    setRefreshing(false);
  }, []);

  const getStatusStyle = (status) => {
    switch(status?.toLowerCase()) {
      case 'completed': return { color: '#00B894', bg: '#E8F8F5' };
      case 'in progress': return { color: '#0984E3', bg: '#EBF5FF' };
      case 'pending': return { color: '#E1B12C', bg: '#FDF7E3' };
      case 'assigned': return { color: '#6C5CE7', bg: '#F3EFFF' };
      default: return { color: '#8E8E93', bg: '#F2F2F7' };
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      <ScrollView 
        contentContainerStyle={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#FFD428"]} />
        }
      >
        
        {/* 1. HEADER SECTION (Live User Data) */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{userName.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={{ flex: 1, marginRight: 10 }}>
              <View style={styles.locationRow}>
                <Feather name="map-pin" size={13} color="#F5A623" />
                <Text style={styles.locationText} numberOfLines={1}>{currentLocation}</Text>
              </View>
              <Text style={styles.greeting} numberOfLines={1}>Hi, {userName}! 👋</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.bellContainer} onPress={() => navigation.navigate('Notifications')}>
            <Feather name="bell" size={24} color="#1A1A1A" />
            <View style={styles.badge}><Text style={styles.badgeText}>3</Text></View>
          </TouchableOpacity>
        </View>

        {/* 2. MAIN PROMOTIONAL BANNER (Fixed Image Banner) */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>We Keep Your{'\n'}Equipment Running</Text>
            <Text style={styles.bannerSub}>Fast. Reliable. Professional.</Text>
            <TouchableOpacity style={styles.bannerButton} onPress={() => navigation.navigate('BookNow')}>
              <Text style={styles.bannerButtonText}>Book a Service</Text>
            </TouchableOpacity>
          </View>
          <MaterialCommunityIcons name="toolbox" size={50} color="#1A1A1A" style={styles.bannerToolbox} />
          <Image source={require('../../assets/images/eng.png')} style={styles.bannerImage} resizeMode="contain" />
        </View>

        {/* 3. QUICK ACTIONS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <TouchableOpacity><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
        </View>
        <View style={styles.quickActionsRow}>
          <ActionCard icon="calendar-clock" lib="MaterialCommunityIcons" bgColor="#EBF2FF" iconColor="#0066FF" title="Book Service" onPress={() => navigation.navigate('BookNow')} />
          <ActionCard icon="clipboard-check-multiple" lib="MaterialCommunityIcons" bgColor="#E8F8F5" iconColor="#00B894" title="My Services" onPress={() => navigation.navigate('My Bookings')} />
          <ActionCard icon="ticket-percent" lib="MaterialCommunityIcons" bgColor="#FFF9E6" iconColor="#F5A623" title="Offers" onPress={() => navigation.navigate('Offers')} />
          <ActionCard icon="face-agent" lib="MaterialCommunityIcons" bgColor="#F3EFFF" iconColor="#6C5CE7" title="Support" />
        </View>

        {/* 4. DYNAMIC SUPABASE BANNERS (Live Offers) */}
        {activeBanners.length > 0 && activeBanners.map((banner) => (
          <TouchableOpacity key={banner.id} style={[styles.alertBanner, { borderColor: banner.bg_color || '#EBF2FF' }]} activeOpacity={0.8}>
            <View style={[styles.alertIconBg, { backgroundColor: banner.bg_color || '#0052FF' }]}>
              {banner.banner_type === 'alert' ? (
                <MaterialIcons name="warning" size={22} color="#FFFFFF" />
              ) : (
                <FontAwesome5 name="gift" size={18} color="#FFFFFF" />
              )}
            </View>
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.alertTitle}>{banner.title}</Text>
              <Text style={styles.alertSub}>{banner.subtitle}</Text>
            </View>
            <Feather name="chevron-right" size={24} color="#8E8E93" />
          </TouchableOpacity>
        ))}

        {/* 5. MY RECENT SERVICES (Live from Supabase) */}
        <View style={[styles.sectionHeader, { marginTop: activeBanners.length > 0 ? 25 : 15 }]}>
          <Text style={styles.sectionTitle}>My Recent Services</Text>
          <TouchableOpacity onPress={() => navigation.navigate('My Bookings')}><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
        </View>
        
        <View style={styles.recentContainer}>
          {isLoading ? (
            <View>
              <Skeleton width="100%" height={80} borderRadius={15} style={{ marginBottom: 15 }} />
              <Skeleton width="100%" height={80} borderRadius={15} style={{ marginBottom: 15 }} />
            </View>
          ) : recentServices.length > 0 ? (
            recentServices.map((service, index) => {
              const statusStyle = getStatusStyle(service.status);
              // UUID को छोटा करके ID की तरह दिखाना
              const shortId = `ORD-${service.id.substring(0, 5).toUpperCase()}`;
              return (
                <RecentCard 
                  key={service.id || index}
                  title={service.services?.name || 'Service Task'} 
                  id={shortId} 
                  status={service.status} 
                  statusColor={statusStyle.color} 
                  statusBg={statusStyle.bg} 
                  icon={service.services?.icon_name || 'tools'} 
                />
              );
            })
          ) : (
            <View style={styles.emptyState}>
              <MaterialCommunityIcons name="clipboard-text-outline" size={40} color="#8E8E93" />
              <Text style={styles.emptyText}>You have no recent bookings.</Text>
              <TouchableOpacity style={styles.bookNowEmptyBtn} onPress={() => navigation.navigate('BookNow')}>
                <Text style={styles.bookNowEmptyText}>Book a Service</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* 6. CONTACT SUPPORT BANNER */}
        <View style={styles.supportBanner}>
          <View style={styles.supportIconBg}>
            <Feather name="headphones" size={24} color="#1A1A1A" />
          </View>
          <View style={styles.supportTextContainer}>
            <Text style={styles.supportTitle}>Need Immediate Help?</Text>
            <Text style={styles.supportSub}>Our support team is ready to assist you.</Text>
          </View>
          <TouchableOpacity style={styles.supportButton}>
            <Text style={styles.supportButtonText}>Contact Now</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

// 💡 ActionCard
function ActionCard({ icon, lib, bgColor, iconColor, title, onPress }) {
  return (
    <TouchableOpacity style={styles.actionCard} onPress={onPress}>
      <View style={[styles.actionIconBg, { backgroundColor: bgColor }]}>
        {lib === 'Feather' ? (
          <Feather name={icon} size={26} color={iconColor || "#1A1A1A"} />
        ) : (
          <MaterialCommunityIcons name={icon} size={28} color={iconColor || "#1A1A1A"} />
        )}
      </View>
      <Text style={styles.actionTitle}>{title}</Text>
    </TouchableOpacity>
  );
}

// 💡 RecentCard (Live Data के लिए)
function RecentCard({ title, id, status, statusColor, statusBg, icon }) {
  return (
    <TouchableOpacity style={styles.recentCard}>
      <View style={styles.recentIconBg}>
        <MaterialCommunityIcons name={icon} size={30} color="#1A1A1A" />
      </View>
      <View style={styles.recentInfo}>
        <Text style={styles.recentTitle}>{title}</Text>
        <Text style={styles.recentId}>{id}</Text>
      </View>
      <View style={styles.recentRight}>
        <View style={[styles.statusBadge, { backgroundColor: statusBg }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>{status}</Text>
        </View>
        <Feather name="chevron-right" size={20} color="#8E8E93" style={{ marginLeft: 5 }} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFAFA', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  scrollContainer: { paddingHorizontal: 20, paddingBottom: 120 },
  
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15, marginBottom: 25 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: 10 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#FFD428', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarText: { fontSize: 22, fontWeight: '900', color: '#1A1A1A', letterSpacing: -1 },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  locationText: { fontSize: 12, fontWeight: '600', color: '#666666', marginLeft: 3 },
  greeting: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },

  bellContainer: { position: 'relative', padding: 8, backgroundColor: '#FFFFFF', borderRadius: 12, elevation: 2, borderWidth: 1, borderColor: '#F2F2F7' },
  badge: { position: 'absolute', top: -2, right: -2, backgroundColor: '#FF3B30', width: 18, height: 18, borderRadius: 9, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FAFAFA' },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },

  banner: { backgroundColor: '#FFF9E6', borderRadius: 20, padding: 20, flexDirection: 'row', overflow: 'hidden', marginBottom: 25, borderWidth: 1, borderColor: '#FFEBBA', minHeight: 160 },
  bannerContent: { flex: 1, zIndex: 2, justifyContent: 'center' },
  bannerTitle: { fontSize: 22, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 5 },
  bannerSub: { fontSize: 13, color: '#8E8E93', marginBottom: 15 },
  bannerButton: { backgroundColor: '#FFD428', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10, alignSelf: 'flex-start' },
  bannerButtonText: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A' },
  bannerImage: { position: 'absolute', right: -15, bottom: -10, width: 130, height: 150, zIndex: 10 },
  bannerToolbox: { position: 'absolute', right: 90, bottom: 10, opacity: 0.9, zIndex: 5, transform: [{ rotate: '-10deg' }] },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  viewAll: { fontSize: 14, color: '#F5A623', fontWeight: '600' },

  quickActionsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  actionCard: { width: '23%', backgroundColor: '#FFFFFF', borderRadius: 15, paddingVertical: 15, alignItems: 'center', elevation: 2, borderWidth: 1, borderColor: '#F2F2F7' },
  actionIconBg: { width: 55, height: 55, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  actionTitle: { fontSize: 12, color: '#1A1A1A', fontWeight: '500', textAlign: 'center' },

  // Dynamic Banners
  alertBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 18, padding: 14, marginBottom: 20, elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: {width: 0, height: 3}, borderWidth: 1 },
  alertIconBg: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  alertTitle: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 1 },
  alertSub: { fontSize: 12, color: '#666666', fontWeight: '500' },

  recentContainer: { minHeight: 100, marginBottom: 25 },
  recentCard: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 15, padding: 15, alignItems: 'center', marginBottom: 15, elevation: 2, borderWidth: 1, borderColor: '#F2F2F7' },
  recentIconBg: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#FFF9E6', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  recentInfo: { flex: 1 },
  recentTitle: { fontSize: 15, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 4 },
  recentId: { fontSize: 12, color: '#8E8E93', fontWeight: '500' },
  recentRight: { flexDirection: 'row', alignItems: 'center' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: 'bold' },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 30, backgroundColor: '#FFFFFF', borderRadius: 20, borderWidth: 1, borderColor: '#F2F2F7' },
  emptyText: { color: '#8E8E93', marginTop: 10, fontSize: 14 },
  bookNowEmptyBtn: { marginTop: 15, backgroundColor: '#FFD428', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 10 },
  bookNowEmptyText: { fontWeight: 'bold', color: '#1A1A1A' },

  supportBanner: { backgroundColor: '#FFD428', borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  supportIconBg: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  supportTextContainer: { flex: 1 },
  supportTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 2 },
  supportSub: { fontSize: 12, color: '#1A1A1A', opacity: 0.8 },
  supportButton: { backgroundColor: '#FFFFFF', paddingVertical: 10, paddingHorizontal: 15, borderRadius: 10 },
  supportButtonText: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A' },

  bottomSpacer: { height: 60 },
});
