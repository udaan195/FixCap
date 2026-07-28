import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, 
  Platform, StatusBar, RefreshControl 
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import Skeleton from '../../components/Skeleton'; 

// 👇 यहाँ props में navigation जोड़ दिया है
export default function NotificationsScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    setTimeout(() => {
      setNotifications([
        {
          id: '1',
          title: 'Service In Progress 🛠️',
          message: 'Your AC Repair service (#EC12346) is currently in progress.',
          time: '10 mins ago',
          read: false,
          icon: 'air-conditioner'
        },
        {
          id: '2',
          title: 'Maintenance Completed ✅',
          message: 'Generator maintenance (#EC12345) has been completed successfully.',
          time: '2 hours ago',
          read: true,
          icon: 'generator-portable'
        },
        {
          id: '3',
          title: 'Welcome to FixCap! 🎉',
          message: 'Thank you for choosing FixCap. Book your first professional service today.',
          time: '1 day ago',
          read: true,
          icon: 'party-popper'
        }
      ]);
      setLoading(false);
      setRefreshing(false);
    }, 800);
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchNotifications();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      
      {/* Header with Back Button */}
      <View style={styles.header}>
        {/* 👇 अब यह नॉर्मल React Navigation का goBack इस्तेमाल करेगा */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#FFD428"]} />
        }
      >
        {loading && !refreshing ? (
          <View>
            <Skeleton width="100%" height={90} borderRadius={15} style={{ marginBottom: 15 }} />
            <Skeleton width="100%" height={90} borderRadius={15} style={{ marginBottom: 15 }} />
            <Skeleton width="100%" height={90} borderRadius={15} style={{ marginBottom: 15 }} />
          </View>
        ) : notifications.length > 0 ? (
          notifications.map((item) => (
            <View key={item.id} style={[styles.notificationCard, !item.read && styles.unreadCard]}>
              <View style={styles.iconBg}>
                <MaterialCommunityIcons name={item.icon} size={24} color="#1A1A1A" />
              </View>
              <View style={styles.contentContainer}>
                <View style={styles.titleRow}>
                  <Text style={styles.notificationTitle}>{item.title}</Text>
                  {!item.read && <View style={styles.unreadDot} />}
                </View>
                <Text style={styles.notificationMessage}>{item.message}</Text>
                <Text style={styles.notificationTime}>{item.time}</Text>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Feather name="bell-off" size={50} color="#8E8E93" />
            <Text style={styles.emptyText}>No notifications yet</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFAFA', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F2F2F7', backgroundColor: '#FFFFFF' },
  backButton: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#FFF9E6', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  scrollContainer: { padding: 20, paddingBottom: 40 },
  notificationCard: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 15, marginBottom: 15, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, borderWidth: 1, borderColor: '#F2F2F7' },
  unreadCard: { backgroundColor: '#FFFAED', borderColor: '#FFD428' }, 
  iconBg: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#FFF9E6', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  contentContainer: { flex: 1 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  notificationTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#FF3B30' },
  notificationMessage: { fontSize: 14, color: '#666666', lineHeight: 20, marginBottom: 8 },
  notificationTime: { fontSize: 12, color: '#8E8E93' },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 100 },
  emptyText: { color: '#8E8E93', marginTop: 15, fontSize: 16, fontWeight: '500' }
});
