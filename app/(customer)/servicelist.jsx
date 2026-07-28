import React from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, FlatList, 
  TouchableOpacity, Platform, StatusBar, Image 
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

// 🚀 1. 3D PNG आइकन्स की मैपिंग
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

// 🚀 2. डमी डेटा (पूरी डिटेल्स के साथ ताकि अगली स्क्रीन पर सही डेटा जाए)
const DUMMY_SERVICES = [
  { 
    id: '1', title: 'Door Lock Installation', desc: 'Installation of premium door locks for safety and security.', 
    time: '30 - 45 mins', price: '299', rating: '4.8', reviews: '128', 
    image: 'https://images.unsplash.com/photo-1558025246-81a6c4ae237f?w=600&q=80',
    includes: ['Lock fitting and installation', 'Drilling and adjustments', 'Alignment and testing', 'Quality check']
  },
  { 
    id: '2', title: 'Door Installation', desc: 'Professional installation of wooden / flush doors.', 
    time: '1.5 - 2 hrs', price: '899', rating: '4.9', reviews: '85',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
    includes: ['Door fitting', 'Hinge installation', 'Alignment and testing', 'Basic cleanup']
  },
  { 
    id: '3', title: 'Wardrobe Installation', desc: 'Custom wardrobe installation with perfect finishing.', 
    time: '2 - 3 hrs', price: '1299', rating: '4.7', reviews: '210',
    image: 'https://images.unsplash.com/photo-1595514535311-57d609c138d6?w=600&q=80',
    includes: ['Assembly of panels', 'Hardware fitting', 'Door alignment', 'Final finishing check']
  },
  { 
    id: '4', title: 'Kitchen Cabinet Installation', desc: 'Modular kitchen cabinet installation and fitting.', 
    time: '2 - 3 hrs', price: '1499', rating: '4.6', reviews: '94',
    image: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=600&q=80',
    includes: ['Cabinet assembly', 'Wall mounting', 'Hinge and handle fitting', 'Leveling']
  },
  { 
    id: '5', title: 'Bed Assembly', desc: 'Assembly and installation of all types of beds.', 
    time: '1 - 1.5 hrs', price: '599', rating: '4.8', reviews: '320',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80',
    includes: ['Frame assembly', 'Headboard attachment', 'Slat placement', 'Stability check']
  }
];

export default function ServiceListScreen({ route, navigation }) {
  const { categoryTitle, searchCategory } = route.params || {};

  const getHeaderIcon = () => {
    const cat = (searchCategory || categoryTitle || '').toLowerCase();
    if (cat.includes('ac')) return serviceIcons.ac;
    if (cat.includes('plumb')) return serviceIcons.plb;
    if (cat.includes('electric')) return serviceIcons.elc;
    if (cat.includes('clean')) return serviceIcons.cln;
    if (cat.includes('paint')) return serviceIcons.ptr;
    if (cat.includes('carpent')) return serviceIcons.cptr;
    if (cat.includes('wash') || cat.includes('appliance')) return serviceIcons.wm;
    if (cat.includes('tv')) return serviceIcons.tv;
    if (cat.includes('refrigerat')) return serviceIcons.ref;
    if (cat.includes('heater') || cat.includes('geyser')) return serviceIcons.gsh;
    return serviceIcons.default;
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/* Left: Image */}
      <Image source={{ uri: item.image }} style={styles.cardImage} />

      {/* Middle: Info */}
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.cardDesc} numberOfLines={2}>{item.desc}</Text>
        <View style={styles.timeRow}>
          <Feather name="clock" size={12} color="#8E8E93" />
          <Text style={styles.timeText}>{item.time}</Text>
        </View>
      </View>

      {/* Right: Price & Button */}
      <View style={styles.cardRight}>
        <Text style={styles.cardPrice}>₹{item.price}</Text>
        
        {/* 🚀 यहाँ जादू है: क्लिक करने पर item का पूरा डेटा अगली स्क्रीन पर भेज रहे हैं */}
        <TouchableOpacity 
          style={styles.viewBtn}
          onPress={() => navigation.navigate('ServiceDetail', { service: item })}
        >
          <Text style={styles.viewBtnText}>View</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#FFD428" barStyle="dark-content" />
      
      {/* 🟨 YELLOW HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Feather name="arrow-left" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        
        <View style={styles.headerTitleRow}>
          <View style={styles.iconCircle}>
            <Image source={getHeaderIcon()} style={styles.headerIconImage} resizeMode="contain" />
          </View>
          <Text style={styles.headerTitle}>{categoryTitle || 'Services'}</Text>
        </View>
      </View>

      {/* ⬜ MAIN CONTENT AREA */}
      <View style={styles.contentContainer}>
        
        {/* 🏆 Expert Badge Sub-header */}
        <View style={styles.subHeader}>
          <MaterialCommunityIcons name="medal" size={32} color="#F5A623" />
          <View style={styles.subHeaderTextContainer}>
            <Text style={styles.subHeaderTitle}>Expert {categoryTitle?.split(' ')[0] || 'Professionals'} for Your Home</Text>
            <Text style={styles.subHeaderDesc}>High quality work • On-time service • Fair prices</Text>
          </View>
        </View>

        {/* 📋 SERVICES LIST */}
        <FlatList
          data={DUMMY_SERVICES}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: '#FFD428', 
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 
  },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFD428', 
    paddingHorizontal: 15, 
    paddingVertical: 15 
  },
  backBtn: { marginRight: 15 },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconCircle: { 
    width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFFFFF', 
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
    elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 3
  },
  headerIconImage: { width: 28, height: 28 },
  headerTitle: { fontSize: 20, fontWeight: '900', color: '#1A1A1A' },

  contentContainer: { flex: 1, backgroundColor: '#F5F5F5' },
  
  subHeader: { 
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, 
    paddingVertical: 15, backgroundColor: '#FAFAFA',
    borderBottomWidth: 1, borderBottomColor: '#EEEEEE', marginBottom: 10
  },
  subHeaderTextContainer: { marginLeft: 12, flex: 1 },
  subHeaderTitle: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 2 },
  subHeaderDesc: { fontSize: 11, color: '#666666' },

  listContainer: { paddingHorizontal: 15, paddingBottom: 40 },
  card: { 
    flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 12, 
    padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#EEEEEE',
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, 
    shadowOpacity: 0.05, shadowRadius: 3 
  },
  cardImage: { width: 80, height: 80, borderRadius: 8, backgroundColor: '#F2F2F7' },
  cardContent: { flex: 1, paddingHorizontal: 12, justifyContent: 'center' },
  cardTitle: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 4 },
  cardDesc: { fontSize: 10, color: '#666666', lineHeight: 14, marginBottom: 8 },
  timeRow: { flexDirection: 'row', alignItems: 'center' },
  timeText: { fontSize: 10, color: '#8E8E93', marginLeft: 4, fontWeight: '500' },
  cardRight: { justifyContent: 'space-between', alignItems: 'flex-end', paddingVertical: 2 },
  cardPrice: { fontSize: 16, fontWeight: '900', color: '#1A1A1A' },
  viewBtn: { backgroundColor: '#FFD428', paddingVertical: 6, paddingHorizontal: 16, borderRadius: 6 },
  viewBtnText: { fontSize: 12, fontWeight: 'bold', color: '#1A1A1A' }
});
