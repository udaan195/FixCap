import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, 
  Platform, StatusBar 
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

// डमी बुकिंग डेटा (असली ऐप में यह डेटाबेस से आएगा)
const bookingsData = [
  {
    id: '#BK10254',
    title: 'AC Repair & Service',
    date: '12 May 2025, 10:30 AM',
    address: '221B Baker Street, London',
    price: '499',
    status: 'Pending',
    icon: 'air-conditioner',
    iconColor: '#4A90E2',
    iconBg: '#F0F8FF',
    provider: { name: 'Rohit Sharma', role: 'Electrician' }
  },
  {
    id: '#BK10253',
    title: 'Plumbing Service',
    date: '11 May 2025, 02:00 PM',
    address: '221B Baker Street, London',
    price: '349',
    status: 'Accepted',
    icon: 'pipe-wrench',
    iconColor: '#50E3C2',
    iconBg: '#E6FFF9',
    provider: { name: 'Amit Verma', role: 'Plumber' }
  },
  {
    id: '#BK10252',
    title: 'Washing Machine Repair',
    date: '10 May 2025, 11:00 AM',
    address: '221B Baker Street, London',
    price: '599',
    status: 'Completed',
    icon: 'washing-machine',
    iconColor: '#8E8E93',
    iconBg: '#F2F2F7',
    provider: { name: 'Suraj Kumar', role: 'Appliance Technician' }
  },
  {
    id: '#BK10251',
    title: 'Electrical Installation',
    date: '08 May 2025, 04:30 PM',
    address: '221B Baker Street, London',
    price: '899',
    status: 'Cancelled',
    icon: 'lightning-bolt',
    iconColor: '#F5A623',
    iconBg: '#FFF9E6',
    provider: { name: 'Vikram Singh', role: 'Electrician' }
  },
];

const filterTabs = ['All', 'Pending', 'Accepted', 'In Progress', 'Completed', 'Cancelled'];

export default function MyBookingsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('All');

  // टैब के हिसाब से बुकिंग फिल्टर करना
  const filteredBookings = activeTab === 'All' 
    ? bookingsData 
    : bookingsData.filter(booking => booking.status === activeTab);

  // स्टेटस के हिसाब से बैज का रंग और आइकॉन सेट करने का फंक्शन
  const getStatusStyles = (status) => {
    switch (status) {
      case 'Pending': return { color: '#F5A623', bg: '#FFF9E6', icon: 'clock' };
      case 'Accepted': return { color: '#0984E3', bg: '#EBF5FF', icon: 'check-circle' };
      case 'In Progress': return { color: '#4A90E2', bg: '#F0F8FF', icon: 'settings' };
      case 'Completed': return { color: '#00B894', bg: '#E8F8F5', icon: 'check-circle' };
      case 'Cancelled': return { color: '#FF3B30', bg: '#FFF0F0', icon: 'x-circle' };
      default: return { color: '#8E8E93', bg: '#F2F2F7', icon: 'info' };
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      
      {/* 1. Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Feather name="arrow-left" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Bookings</Text>
        <TouchableOpacity style={styles.iconButton}>
          <Feather name="search" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      {/* 2. Filter Tabs (Horizontal Scroll) */}
      <View style={styles.tabsWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsContainer}>
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity 
                key={tab} 
                onPress={() => setActiveTab(tab)}
                style={[styles.tabButton, isActive && styles.activeTabButton]}
              >
                <Text style={[styles.tabText, isActive && styles.activeTabText]}>{tab}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* 3. Bookings List */}
      <ScrollView 
        contentContainerStyle={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
      >
        {filteredBookings.length > 0 ? (
          filteredBookings.map((item) => {
            const statusStyle = getStatusStyles(item.status);

            return (
              <View key={item.id} style={styles.bookingCard}>
                
                {/* Top Section: Icon, Details & Price */}
                <View style={styles.cardTop}>
                  <View style={[styles.serviceIconBg, { backgroundColor: item.iconBg }]}>
                    <MaterialCommunityIcons name={item.icon} size={30} color={item.iconColor} />
                  </View>
                  
                  <View style={styles.cardContent}>
                    <View style={styles.titleRow}>
                      <Text style={styles.serviceTitle} numberOfLines={1}>{item.title}</Text>
                      {/* Status Badge */}
                      <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                        <Feather name={statusStyle.icon} size={12} color={statusStyle.color} style={{ marginRight: 4 }} />
                        <Text style={[styles.statusText, { color: statusStyle.color }]}>{item.status}</Text>
                      </View>
                    </View>

                    <Text style={styles.bookingId}>{item.id}</Text>
                    
                    <View style={styles.detailsAndPriceRow}>
                      <View style={styles.dateTimeAddress}>
                        <View style={styles.infoRow}>
                          <Feather name="calendar" size={14} color="#8E8E93" />
                          <Text style={styles.infoText}>{item.date}</Text>
                        </View>
                        <View style={styles.infoRow}>
                          <Feather name="map-pin" size={14} color="#8E8E93" />
                          <Text style={styles.infoText} numberOfLines={1}>{item.address}</Text>
                        </View>
                      </View>
                      
                      <View style={styles.priceContainer}>
                        <Text style={styles.priceText}>₹{item.price}</Text>
                      </View>
                    </View>

                  </View>
                </View>

                <View style={styles.divider} />

                {/* Bottom Section: Provider & View Details */}
                <View style={styles.cardBottom}>
                  <View style={styles.providerInfo}>
                    <View style={styles.providerAvatar}>
                      <Text style={styles.avatarText}>{item.provider.name.charAt(0)}</Text>
                    </View>
                    <View>
                      <Text style={styles.providerName}>{item.provider.name}</Text>
                      <Text style={styles.providerRole}>{item.provider.role}</Text>
                    </View>
                  </View>

                  <TouchableOpacity style={styles.viewDetailsBtn}>
                    <Text style={styles.viewDetailsText}>View Details</Text>
                    <Feather name="chevron-right" size={16} color="#F5A623" />
                  </TouchableOpacity>
                </View>

              </View>
            );
          })
        ) : (
          <View style={styles.emptyState}>
            <Feather name="calendar" size={50} color="#E5E5EA" />
            <Text style={styles.emptyText}>No bookings found</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFAFA', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  
  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 15, paddingBottom: 15, backgroundColor: '#FFFFFF' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  iconButton: { padding: 5 },

  // Tabs
  tabsWrapper: { backgroundColor: '#FFFFFF', paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#F2F2F7' },
  tabsContainer: { paddingHorizontal: 20, gap: 10, alignItems: 'center' },
  tabButton: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E5EA' },
  activeTabButton: { backgroundColor: '#FFF9E6', borderColor: '#FFF9E6' },
  tabText: { fontSize: 13, color: '#666666', fontWeight: '500' },
  activeTabText: { color: '#F5A623', fontWeight: 'bold' },

  // Scroll Container
  scrollContainer: { padding: 20, paddingBottom: 120 }, // 👈 120px padding bottom for Bottom Tab

  // Booking Card
  bookingCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 15, marginBottom: 15, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, borderWidth: 1, borderColor: '#F2F2F7' },
  cardTop: { flexDirection: 'row' },
  serviceIconBg: { width: 60, height: 60, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  cardContent: { flex: 1 },
  
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 2 },
  serviceTitle: { fontSize: 15, fontWeight: 'bold', color: '#1A1A1A', flex: 1, marginRight: 10 },
  statusBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  statusText: { fontSize: 11, fontWeight: 'bold' },
  
  bookingId: { fontSize: 12, color: '#8E8E93', marginBottom: 8 },

  detailsAndPriceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dateTimeAddress: { flex: 1, marginRight: 10 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  infoText: { fontSize: 12, color: '#666666', marginLeft: 6 },
  
  priceContainer: { justifyContent: 'center', alignItems: 'flex-end' },
  priceText: { fontSize: 16, fontWeight: '900', color: '#1A1A1A' },

  divider: { height: 1, backgroundColor: '#F2F2F7', marginVertical: 15 },

  // Card Bottom (Provider)
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  providerInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  providerAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#FFD428', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  avatarText: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  providerName: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A' },
  providerRole: { fontSize: 11, color: '#8E8E93' },

  viewDetailsBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#F5A623' },
  viewDetailsText: { fontSize: 12, fontWeight: '600', color: '#F5A623', marginRight: 4 },

  emptyState: { alignItems: 'center', justifyContent: 'center', marginTop: 100 },
  emptyText: { color: '#8E8E93', marginTop: 10, fontSize: 15, fontWeight: '500' }
});
