import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, 
  TextInput, Platform, StatusBar, Image 
} from 'react-native';
import { Feather, FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';

// 3D PNG आइकन्स की मैपिंग
const serviceIcons = {
  ac: require('../../assets/images/ac.png'),
  electrician: require('../../assets/images/elc.png'),
  elc: require('../../assets/images/elc.png'),
  painter: require('../../assets/images/ptr.png'),
  ptr: require('../../assets/images/ptr.png'),
  carpenter: require('../../assets/images/cptr.png'),
  cptr: require('../../assets/images/cptr.png'),
  washingmachine: require('../../assets/images/wm.png'),
  wm: require('../../assets/images/wm.png'),
  plumber: require('../../assets/images/plb.png'),
  plb: require('../../assets/images/plb.png'),
  refrigerator: require('../../assets/images/ref.png'),
  ref: require('../../assets/images/ref.png'),
  geyser: require('../../assets/images/gsh.png'),
  gsh: require('../../assets/images/gsh.png'),
  cleaning: require('../../assets/images/cln.png'),
  cln: require('../../assets/images/cln.png'),
  tv: require('../../assets/images/tv.png'),
  default: require('../../assets/images/elc.png'),
};

// डेटा जिसमें category (Supabase सर्च के लिए) जोड़ी गई है
const servicesData = [
  { id: '1', name: 'AC Repair &\nService', title: 'AC Repair & Service', category: 'AC Maintenance & Repair', desc: 'Installation, Uninstallation, Gas Refilling, Cleaning', rating: '4.7', reviews: '1200+', iconKey: 'ac', bg: '#F0F8FF' },
  { id: '2', name: 'Plumbing\nService', title: 'Plumbing Service', category: 'Plumbing', desc: 'Tap Repair, Pipe Fitting, Drain Cleaning, etc.', rating: '4.6', reviews: '950+', iconKey: 'plb', bg: '#E6FFF9' },
  { id: '3', name: 'Electrician\nService', title: 'Electrician Service', category: 'Electrical', desc: 'Wiring, Light Fitting, Fan Installation, etc.', rating: '4.8', reviews: '1100+', iconKey: 'elc', bg: '#FFF9E6' },
  { id: '4', name: 'Washing Mach.\nRepair', title: 'Washing Machine Repair', category: 'Washing Machine Repair', desc: 'All Types of Washing Machine Repair', rating: '4.6', reviews: '800+', iconKey: 'wm', bg: '#F2F2F7' },
  { id: '5', name: 'Refrigerator\nRepair', title: 'Refrigerator Repair', category: 'Refrigerator', desc: 'Cooling issues, Gas filling, Panel change', rating: '4.7', reviews: '780+', iconKey: 'ref', bg: '#F0F8FF' },
  { id: '6', name: 'Painting\nService', title: 'Painting Service', category: 'Painting', desc: 'Wall painting, Texture, Waterproofing', rating: '4.5', reviews: '650+', iconKey: 'ptr', bg: '#FFF9E6' },
  { id: '7', name: 'Carpentry\nService', title: 'Carpentry Service', category: 'Carpentry', desc: 'Furniture repair, Door lock fitting', rating: '4.6', reviews: '700+', iconKey: 'cptr', bg: '#FAF0E6' },
  { id: '8', name: 'Home Cleaning\nService', title: 'Home Cleaning Service', category: 'Cleaning', desc: 'Deep cleaning, Sofa cleaning, Bathroom', rating: '4.6', reviews: '1200+', iconKey: 'cln', bg: '#E6FFF9' },
];

export default function ExploreScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');

  // 🚀 जब यूज़र किसी सर्विस पर क्लिक करेगा, तो वो सीधे ServiceList स्क्रीन पर जाएगा
  const handleServiceClick = (item) => {
    navigation.navigate('ServiceList', { 
      categoryTitle: item.title,
      searchCategory: item.category // Supabase में सर्च करने के लिए
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      
      {/* 1. Header */}
      <View style={styles.header}>
        <View style={{ width: 24 }} /> 
        <Text style={styles.headerTitle}>Explore Services</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
          <Feather name="bell" size={24} color="#1A1A1A" />
          <View style={styles.badge} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* 2. Search Bar & Filter */}
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <Feather name="search" size={20} color="#8E8E93" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for a service..."
              placeholderTextColor="#8E8E93"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Feather name="sliders" size={20} color="#F5A623" />
          </TouchableOpacity>
        </View>

        {/* 3. Promotional Banner */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>Quality Services{'\n'}You Can Trust</Text>
            <Text style={styles.bannerSub}>Book professional experts{'\n'}for your home needs</Text>
            
            <View style={styles.dotsRow}>
              <View style={[styles.dot, styles.activeDot]} />
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
          </View>
          
          <MaterialCommunityIcons name="toolbox" size={55} color="#1A1A1A" style={styles.bannerToolbox} />
          <Image source={require('../../assets/images/eng.png')} style={styles.bannerImage} resizeMode="contain" />
        </View>

        {/* 4. Popular Services (Grid) */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Services</Text>
          <TouchableOpacity><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
        </View>

        <View style={styles.gridContainer}>
          {servicesData.map((item) => {
            const iconSource = serviceIcons[item.iconKey] || serviceIcons.default;
            return (
              <TouchableOpacity 
                key={`grid-${item.id}`} 
                style={styles.gridCard}
                activeOpacity={0.7}
                onPress={() => handleServiceClick(item)} // 👈 Navigation Action
              >
                <View style={[styles.gridIconBg, { backgroundColor: item.bg }]}>
                  <Image source={iconSource} style={styles.gridIconImage} resizeMode="contain" />
                </View>
                <Text style={styles.gridName} numberOfLines={2}>{item.name}</Text>
                <View style={styles.ratingRow}>
                  <FontAwesome name="star" size={10} color="#F5A623" />
                  <Text style={styles.gridRating}>{item.rating} <Text style={{color: '#8E8E93'}}>({item.reviews})</Text></Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 5. All Services (List) */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>All Services</Text>
          <TouchableOpacity><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
        </View>

        <View style={styles.listContainer}>
          {servicesData.map((item) => {
            const iconSource = serviceIcons[item.iconKey] || serviceIcons.default;
            return (
              <TouchableOpacity 
                key={`list-${item.id}`} 
                style={styles.listCard}
                activeOpacity={0.7}
                onPress={() => handleServiceClick(item)} // 👈 Navigation Action
              >
                <View style={[styles.listIconBg, { backgroundColor: item.bg }]}>
                  <Image source={iconSource} style={styles.listIconImage} resizeMode="contain" />
                </View>
                
                <View style={styles.listContent}>
                  <Text style={styles.listTitle}>{item.title}</Text>
                  <Text style={styles.listDesc} numberOfLines={1}>{item.desc}</Text>
                </View>

                <View style={styles.listRight}>
                  <View style={styles.ratingRow}>
                    <FontAwesome name="star" size={12} color="#F5A623" />
                    <Text style={styles.listRating}>{item.rating} <Text style={{color: '#8E8E93', fontSize: 10}}>({item.reviews})</Text></Text>
                  </View>
                  <Feather name="chevron-right" size={20} color="#8E8E93" style={{ marginLeft: 5 }} />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 15, paddingBottom: 10 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  badge: { position: 'absolute', top: 0, right: 2, backgroundColor: '#FF3B30', width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: '#FFF' },
  scrollContainer: { paddingHorizontal: 20, paddingBottom: 120 },
  searchRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, marginBottom: 20 },
  searchContainer: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#F2F2F7', borderRadius: 12, paddingHorizontal: 15, height: 50, marginRight: 10 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: '#1A1A1A' },
  filterButton: { width: 50, height: 50, backgroundColor: '#FFF9E6', borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#FFEBBA' },

  banner: { backgroundColor: '#FFD428', borderRadius: 20, padding: 20, flexDirection: 'row', overflow: 'hidden', marginBottom: 25, height: 160, position: 'relative' },
  bannerContent: { flex: 1, zIndex: 2, justifyContent: 'center' },
  bannerTitle: { fontSize: 20, fontWeight: '900', color: '#1A1A1A', marginBottom: 5, lineHeight: 24 },
  bannerSub: { fontSize: 12, color: '#1A1A1A', opacity: 0.8, marginBottom: 15 },
  dotsRow: { flexDirection: 'row', position: 'absolute', bottom: 0 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#FFFFFF', opacity: 0.5, marginRight: 5 },
  activeDot: { width: 12, opacity: 1, backgroundColor: '#1A1A1A' },
  
  bannerImage: { position: 'absolute', right: -10, bottom: -10, width: 140, height: 160, zIndex: 10 },
  bannerToolbox: { position: 'absolute', right: 110, bottom: 10, opacity: 0.9, zIndex: 5, transform: [{ rotate: '-10deg' }] },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  viewAll: { fontSize: 14, color: '#F5A623', fontWeight: '600' },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 25 },
  gridCard: { width: '23%', backgroundColor: '#FFFFFF', borderRadius: 16, paddingVertical: 15, paddingHorizontal: 5, alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, marginBottom: 15, borderWidth: 1, borderColor: '#F2F2F7' },
  gridIconBg: { width: 45, height: 45, borderRadius: 22.5, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  gridIconImage: { width: 28, height: 28 },
  gridName: { fontSize: 10, fontWeight: 'bold', color: '#1A1A1A', textAlign: 'center', marginBottom: 6, height: 28 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  gridRating: { fontSize: 9, fontWeight: '600', color: '#1A1A1A' },
  listContainer: { paddingBottom: 20 },
  listCard: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F2F2F7' },
  listIconBg: { width: 55, height: 55, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  listIconImage: { width: 34, height: 34 },
  listContent: { flex: 1 },
  listTitle: { fontSize: 15, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 4 },
  listDesc: { fontSize: 12, color: '#8E8E93' },
  listRight: { alignItems: 'flex-end', justifyContent: 'center' },
  listRating: { fontSize: 11, fontWeight: 'bold', color: '#1A1A1A', marginTop: 2 },
});
