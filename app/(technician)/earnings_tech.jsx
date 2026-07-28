import React, { useState, useCallback } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, 
  Platform, StatusBar, RefreshControl 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

export default function EarningsTechScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#064CE5" />

      {/* 🔝 HEADER */}
      <View style={styles.headerBg}>
        <Text style={styles.headerTitle}>Earnings & Payouts</Text>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Total Balance Available</Text>
          <Text style={styles.balanceAmount}>₹12,450.00</Text>
          <TouchableOpacity style={styles.withdrawBigBtn}>
            <Text style={styles.withdrawBigText}>Transfer to Bank</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#064CE5']} />}
      >
        <Text style={styles.sectionTitle}>Recent Transactions</Text>

        {[1, 2, 3, 4].map((i) => (
          <View key={i} style={styles.transactionCard}>
            <View style={[styles.txIconBox, { backgroundColor: i % 2 === 0 ? '#E8F5E9' : '#EBF2FF' }]}>
              <Ionicons name={i % 2 === 0 ? "arrow-down" : "wallet"} size={20} color={i % 2 === 0 ? "#2E7D32" : "#064CE5"} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.txTitle}>{i % 2 === 0 ? 'Payout Credited' : 'Job Payment #98' + i}</Text>
              <Text style={styles.txDate}>25 Jul 2026, 04:30 PM</Text>
            </View>
            <Text style={[styles.txAmount, { color: i % 2 === 0 ? '#2E7D32' : '#1A1A1A' }]}>
              {i % 2 === 0 ? '+ ₹5,000' : '+ ₹850'}
            </Text>
          </View>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F2F4F7' },
  headerBg: { backgroundColor: '#064CE5', paddingHorizontal: 20, paddingTop: 15, paddingBottom: 25, borderBottomLeftRadius: 25, borderBottomRightRadius: 25 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 15 },
  balanceCard: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 20, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
  balanceLabel: { fontSize: 13, color: '#EBF2FF' },
  balanceAmount: { fontSize: 30, fontWeight: '900', color: '#FFFFFF', marginVertical: 6 },
  withdrawBigBtn: { backgroundColor: '#FFFFFF', paddingHorizontal: 24, paddingVertical: 10, borderRadius: 14, marginTop: 10 },
  withdrawBigText: { fontSize: 14, fontWeight: 'bold', color: '#064CE5' },
  scrollContainer: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 12, marginTop: 5 },
  transactionCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4 },
  txIconBox: { width: 42, height: 42, borderRadius: 21, justifyContent: 'center', alignItems: 'center' },
  txTitle: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A' },
  txDate: { fontSize: 11, color: '#8E8E93', marginTop: 2 },
  txAmount: { fontSize: 15, fontWeight: 'bold' }
});
