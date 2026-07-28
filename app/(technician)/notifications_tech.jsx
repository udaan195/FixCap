import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, 
  Platform, StatusBar 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

export default function NotificationsTechScreen({ navigation }) {
  // डमी नोटिफिकेशन्स का डेटा
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      title: 'New Job Request! 🔔',
      description: 'You have a new Water Heater Repair request in Green Park, Delhi.',
      time: '10 mins ago',
      read: false,
      type: 'job'
    },
    {
      id: '2',
      title: 'Payment Credited 💰',
      description: '₹1,250 has been successfully credited to your bank account.',
      time: '2 hours ago',
      read: false,
      type: 'earning'
    },
    {
      id: '3',
      title: 'Job Completed Successfully ✅',
      description: 'Customer Rajesh Sharma rated your service ⭐ 5.0!',
      time: 'Yesterday',
      read: true,
      type: 'success'
    },
    {
      id: '4',
      title: 'Weekly Performance Report 📊',
      description: 'You completed 17 jobs this week with an 85% success rate. Keep it up!',
      time: '2 days ago',
      read: true,
      type: 'system'
    }
  ]);

  const markAllAsRead = () => {
    setNotifications(notifications.map(item => ({ ...item, read: true })));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'job':
        return <MaterialCommunityIcons name="clipboard-alert" size={22} color="#0052FF" />;
      case 'earning':
        return <Ionicons name="wallet" size={22} color="#2E7D32" />;
      case 'success':
        return <Ionicons name="star" size={22} color="#F5A623" />;
      default:
        return <Ionicons name="notifications" size={22} color="#8E24AA" />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* 🔝 HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity onPress={markAllAsRead}>
          <Text style={styles.markReadText}>Mark all read</Text>
        </TouchableOpacity>
      </View>

      {/* 📜 NOTIFICATIONS LIST */}
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {notifications.map((item) => (
          <View key={item.id} style={[styles.card, !item.read && styles.unreadCard]}>
            <View style={styles.cardHeader}>
              <View style={styles.iconContainer}>
                {getIcon(item.type)}
              </View>
              <View style={styles.titleArea}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardTime}>{item.time}</Text>
              </View>
              {!item.read && <View style={styles.unreadDot} />}
            </View>
            <Text style={styles.cardDesc}>{item.description}</Text>
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F2F4F7' },
  
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20, 
    paddingVertical: 15, 
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
    elevation: 2 
  },
  backBtn: { padding: 5 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  markReadText: { fontSize: 13, color: '#0052FF', fontWeight: '600' },

  scrollContainer: { padding: 18 },

  card: { 
    backgroundColor: '#FFFFFF', 
    borderRadius: 16, 
    padding: 16, 
    marginBottom: 14, 
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    borderWidth: 1,
    borderColor: '#EFEFF4'
  },
  unreadCard: { 
    backgroundColor: '#F8FBFF', 
    borderColor: '#D0E1FD',
  },
  cardHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 8 
  },
  iconContainer: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    backgroundColor: '#F0F4FF', 
    justifyContent: 'center', 
    alignItems: 'center',
    marginRight: 12 
  },
  titleArea: { flex: 1 },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: '#1A1A1A' },
  cardTime: { fontSize: 11, color: '#8E8E93', marginTop: 2 },
  unreadDot: { 
    width: 9, 
    height: 9, 
    borderRadius: 4.5, 
    backgroundColor: '#0052FF' 
  },
  cardDesc: { 
    fontSize: 13, 
    color: '#4A4A4A', 
    lineHeight: 18,
    marginLeft: 52 // Icon के सीध में रखने के लिए
  }
});
