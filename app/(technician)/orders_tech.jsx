import React, { useState, useCallback } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, 
  Platform, StatusBar, RefreshControl 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

export default function OrdersTechScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('All'); // All, Active, Completed

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* 🔝 HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders & Jobs</Text>
        <TouchableOpacity>
          <Ionicons name="filter-outline" size={22} color="#064CE5" />
        </TouchableOpacity>
      </View>

      {/* 🏷️ FILTER TABS */}
      <View style={styles.filterRow}>
        {['All', 'Active', 'Completed', 'Cancelled'].map((item) => (
          <TouchableOpacity 
            key={item} 
            style={[styles.filterTab, filter === item && styles.activeFilterTab]}
            onPress={() => setFilter(item)}
          >
            <Text style={[styles.filterText, filter === item && styles.activeFilterText]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#064CE5']} />}
      >
        {/* Dummy Order Cards */}
        {[1, 2, 3, 4].map((i) => (
          <View key={i} style={styles.orderCard}>
            <View style={styles.orderTopRow}>
              <View style={styles.serviceIconBg}>
                <MaterialCommunityIcons name="tools" size={20} color="#064CE5" />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.serviceName}>AC Maintenance & Repair</Text>
                <Text style={styles.orderId}>Order ID: #ORD-98{i}42</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: i === 1 ? '#EBF2FF' : '#E8F5E9' }]}>
                <Text style={[styles.statusText, { color: i === 1 ? '#064CE5' : '#2E7D32' }]}>
                  {i === 1 ? 'In Progress' : 'Completed'}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.customerRow}>
              <Ionicons name="person-outline" size={14} color="#8E8E93" />
              <Text style={styles.customerText}>Rahul Verma • +91 98765 43210</Text>
            </View>
            <View style={[styles.customerRow, { marginTop: 4 }]}>
              <Ionicons name="location-outline" size={14} color="#8E8E93" />
              <Text style={styles.customerText}>Sector 29, Gurugram, Haryana</Text>
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.priceText}>₹850.00</Text>
              <TouchableOpacity style={styles.actionBtn}>
                <Text style={styles.actionBtnText}>View Details ›</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F2F4F7' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, backgroundColor: '#FFFFFF', elevation: 2 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  filterRow: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#FFFFFF', gap: 8 },
  filterTab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F2F2F7' },
  activeFilterTab: { backgroundColor: '#064CE5' },
  filterText: { fontSize: 13, fontWeight: '600', color: '#666666' },
  activeFilterText: { color: '#FFFFFF' },
  scrollContainer: { padding: 16 },
  orderCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, marginBottom: 14, elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
  orderTopRow: { flexDirection: 'row', alignItems: 'center' },
  serviceIconBg: { width: 44, height: 44, borderRadius: 14, backgroundColor: '#EBF2FF', justifyContent: 'center', alignItems: 'center' },
  serviceName: { fontSize: 15, fontWeight: 'bold', color: '#1A1A1A' },
  orderId: { fontSize: 11, color: '#8E8E93', marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  statusText: { fontSize: 10, fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: '#F2F2F7', marginVertical: 12 },
  customerRow: { flexDirection: 'row', alignItems: 'center' },
  customerText: { fontSize: 12, color: '#4A4A4A', marginLeft: 6 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F2F2F7' },
  priceText: { fontSize: 16, fontWeight: '900', color: '#1A1A1A' },
  actionBtn: { backgroundColor: '#EBF2FF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  actionBtnText: { fontSize: 12, fontWeight: 'bold', color: '#064CE5' }
});
