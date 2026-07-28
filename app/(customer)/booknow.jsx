import React from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, 
  Platform, StatusBar, Image 
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

// 3D PNG आइकन्स की मैपिंग
const serviceIcons = {
  ac: require('../../assets/images/ac.png'),
  elc: require('../../assets/images/elc.png'),
  plb: require('../../assets/images/plb.png'),
  cln: require('../../assets/images/cln.png'),
  cptr: require('../../assets/images/cptr.png'),
  ptr: require('../../assets/images/ptr.png'),
  wm: require('../../assets/images/wm.png'),      
  pest: require('../../assets/images/pest.png'),  
  default: require('../../assets/images/elc.png'),
};

const categories = [
  { id: '1', name: 'Plumbing', categoryName: 'Plumbing', iconKey: 'plb' },
  { id: '2', name: 'Electrical', categoryName: 'Electrical', iconKey: 'elc' },
  { id: '3', name: 'AC Service', categoryName: 'AC Maintenance & Repair', iconKey: 'ac' },
  { id: '4', name: 'Cleaning', categoryName: 'Cleaning', iconKey: 'cln' },
  { id: '5', name: 'Carpentry', categoryName: 'Carpentry', iconKey: 'cptr' },
  { id: '6', name: 'Painting', categoryName: 'Painting', iconKey: 'ptr' },
  { id: '7', name: 'Pest Control', categoryName: 'Pest Control', iconKey: 'pest' },
  { id: '8', name: 'Appliances', categoryName: 'Washing Machine Repair', iconKey: 'wm' },
];

const recentServices = [
  { id: 's1', title: 'Pipe Leak Repair', price: '199', icon: 'water-pump' },
  { id: 's2', title: 'AC Gas Refill', price: '499', icon: 'air-filter' },
  { id: 's3', title: 'Door Install', price: '299', icon: 'door' },
  { id: 's4', title: 'Door Lock Install', price: '399', icon: 'door' },
];

const features = [
  { id: 'f1', title: 'Verified\nExperts', icon: 'shield-check' },
  { id: 'f2', title: 'On-time\nService', icon: 'clock-outline' },
  { id: 'f3', title: 'Transparent\nPricing', icon: 'currency-inr' },
  { id: 'f4', title: '24/7\nSupport', icon: 'headset' },
];

export default function BookNowScreen({ navigation }) {
  
  // 🚀 कैटेगरी पर क्लिक करने का फंक्शन
  const handleCategoryClick = (cat) => {
    navigation.navigate('ServiceList', { 
      categoryTitle: cat.name,
      searchCategory: cat.categoryName 
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      
      {/* 1. Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Feather name="arrow-left" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book a Service</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
          <Feather name="bell" size={24} color="#1A1A1A" />
          <View style={styles.badge} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Title Area */}
        <View style={styles.titleContainer}>
          <Text style={styles.mainTitle}>What do you need fixed today?</Text>
        </View>

        {/* 8-Grid Categories */}
        <View style={styles.gridContainer}>
          {categories.map((cat) => {
            const iconSource = serviceIcons[cat.iconKey] || serviceIcons.default;
            return (
              <TouchableOpacity 
                key={cat.id} 
                style={styles.gridItem}
                activeOpacity={0.7}
                onPress={() => handleCategoryClick(cat)} // 👈 यहाँ क्लिक लॉजिक लगाया है
              >
                <View style={styles.iconCircle}>
                  <Image source={iconSource} style={styles.gridIconImage} resizeMode="contain" />
                </View>
                <Text style={styles.gridText}>{cat.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Recent / Frequent Services */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent / Frequent</Text>
          <TouchableOpacity><Text style={styles.viewAll}>View All <Feather name="chevron-right" size={14}/></Text></TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
          {recentServices.map((service) => (
            <View key={service.id} style={styles.serviceCard}>
              <View style={styles.cardImagePlaceholder}>
                <MaterialCommunityIcons name={service.icon} size={40} color="#8E8E93" />
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle} numberOfLines={1}>{service.title}</Text>
                <Text style={styles.cardPriceDesc}>Starts at</Text>
                <Text style={styles.cardPrice}>₹{service.price}</Text>
                <TouchableOpacity style={styles.bookBtn}>
                  <Text style={styles.bookBtnText}>Book</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Promotional Trust Banner */}
        <View style={styles.trustBanner}>
          <View style={styles.trustContent}>
            <Text style={styles.trustTitle}>Fast & Reliable</Text>
            <Text style={styles.trustSub}>Trusted experts at your{'\n'}doorstep in 60 mins*</Text>
          </View>
          <View style={styles.guaranteeBadge}>
            <MaterialCommunityIcons name="shield-check" size={20} color="#F5A623" />
            <Text style={styles.guaranteeText}>100%{'\n'}Satisfaction{'\n'}Guarantee</Text>
          </View>
        </View>

        {/* 4 Bottom Features */}
        <View style={styles.featuresRow}>
          {features.map((feat) => (
            <View key={feat.id} style={styles.featureItem}>
              <View style={styles.featureIconBg}>
                <MaterialCommunityIcons name={feat.icon} size={24} color="#F5A623" />
              </View>
              <Text style={styles.featureText} style={{textAlign: 'center', fontSize: 10, color: '#666666', fontWeight: '500', lineHeight: 14}}>{feat.title}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFAFA', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 15, paddingBottom: 10, backgroundColor: '#FAFAFA' },
  backBtn: { width: 30 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  badge: { position: 'absolute', top: 0, right: 2, backgroundColor: '#FF3B30', width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: '#FFF' },
  scrollContainer: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 120 }, 
  titleContainer: { marginBottom: 25 },
  mainTitle: { fontSize: 22, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 5 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  gridItem: { width: '23%', alignItems: 'center', marginBottom: 20 },
  iconCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#FFF9E6', justifyContent: 'center', alignItems: 'center', marginBottom: 8, borderWidth: 1, borderColor: '#FFEBBA' },
  gridIconImage: { width: 34, height: 34 }, 
  gridText: { fontSize: 11, color: '#1A1A1A', fontWeight: '500', textAlign: 'center' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  viewAll: { fontSize: 14, color: '#F5A623', fontWeight: '600' },
  horizontalScroll: { paddingBottom: 20, gap: 15 },
  serviceCard: { width: 150, backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#F2F2F7', overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5 },
  cardImagePlaceholder: { height: 90, backgroundColor: '#F2F2F7', justifyContent: 'center', alignItems: 'center' },
  cardContent: { padding: 12 },
  cardTitle: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 4 },
  cardPriceDesc: { fontSize: 10, color: '#8E8E93' },
  cardPrice: { fontSize: 16, fontWeight: '900', color: '#1A1A1A', marginBottom: 10 },
  bookBtn: { backgroundColor: '#FFD428', paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  bookBtnText: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A' },
  trustBanner: { backgroundColor: '#FFF9E6', borderRadius: 16, padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 25, borderWidth: 1, borderColor: '#FFEBBA' },
  trustContent: { flex: 1 },
  trustTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 4 },
  trustSub: { fontSize: 12, color: '#666666', lineHeight: 18 },
  guaranteeBadge: { backgroundColor: '#FFFFFF', padding: 10, borderRadius: 12, alignItems: 'center', width: 90, elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2 },
  guaranteeText: { fontSize: 9, fontWeight: 'bold', color: '#1A1A1A', textAlign: 'center', marginTop: 4 },
  featuresRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 5 },
  featureItem: { alignItems: 'center', width: '23%' },
  featureIconBg: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', marginBottom: 8, borderWidth: 1, borderColor: '#F2F2F7' },
});
