import React, { useState, useCallback } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, 
  Platform, StatusBar, RefreshControl 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

export default function LeadsTechScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* 🔝 HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Available Leads ⚡</Text>
        <Text style={styles.headerSub}>Jobs near your location</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#064CE5']} />}
      >
        {[1, 2, 3].map((i) => (
          <View key={i} style={styles.leadCard}>
            <View style={styles.leadTopRow}>
              <View style={styles.leadIconBox}>
                <MaterialCommunityIcons name="flash" size={22} color="#FF9800" />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.leadTitle}>Washing Machine Repair</Text>
                <Text style={styles.leadDistance}>📍 2.4 km away • DLF Phase 3</Text>
              </View>
              <Text style={styles.leadPayout}>₹650</Text>
            </View>

            <Text style={styles.leadDesc}>Customer reported heavy noise and spinning issue during high speed cycle.</Text>

            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.rejectBtn}>
                <Text style={styles.rejectText}>Decline</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.acceptBtn}>
                <Text style={styles.acceptText}>Accept Job</Text>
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
  header: { paddingHorizontal: 20, paddingVertical: 15, backgroundColor: '#FFFFFF', elevation: 2 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  headerSub: { fontSize: 12, color: '#8E8E93', marginTop: 2 },
  scrollContainer: { padding: 16 },
  leadCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, marginBottom: 16, elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, borderWidth: 1, borderColor: '#FFE0B2' },
  leadTopRow: { flexDirection: 'row', alignItems: 'center' },
  leadIconBox: { width: 45, height: 45, borderRadius: 15, backgroundColor: '#FFF3E0', justifyContent: 'center', alignItems: 'center' },
  leadTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  leadDistance: { fontSize: 12, color: '#666666', marginTop: 3 },
  leadPayout: { fontSize: 18, fontWeight: '900', color: '#2E7D32' },
  leadDesc: { fontSize: 13, color: '#4A4A4A', marginVertical: 12, lineHeight: 18 },
  btnRow: { flexDirection: 'row', gap: 12, marginTop: 4 },
  rejectBtn: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: '#FFF0F0', alignItems: 'center' },
  rejectText: { fontSize: 14, fontWeight: 'bold', color: '#D32F2F' },
  acceptBtn: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: '#064CE5', alignItems: 'center' },
  acceptText: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF' }
});
