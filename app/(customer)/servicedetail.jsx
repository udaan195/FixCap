import React, { useState, useRef } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, 
  TouchableOpacity, Image, Platform, StatusBar, FlatList, Dimensions 
} from 'react-native';
import { Feather, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ServiceDetailScreen({ route, navigation }) {
  // 🚀 डायनामिक डेटा (इसमें अब 'image' की जगह 'images' का Array (लिस्ट) है)
  const service = route.params?.service || {
    title: 'Door Lock Installation',
    desc: 'Installation of premium door locks for safety and security. We use high-quality locks and provide professional installation by experienced carpenters.',
    price: '299',
    time: '30 - 45 mins',
    rating: '4.8',
    reviews: '128',
    // 📸 यहाँ एक से ज़्यादा इमेजेज का डेमो है (Supabase से भी ऐसा ही Array आएगा)
    images: [
      'https://images.unsplash.com/photo-1558025246-81a6c4ae237f?w=600&q=80',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
      'https://images.unsplash.com/photo-1595514535311-57d609c138d6?w=600&q=80'
    ],
    includes: [
      'Lock fitting and installation', 'Drilling and adjustments', 
      'Alignment and testing', 'Quality check', 'Basic cleaning after installation'
    ]
  };

  // 🚀 1. Image Slider के लिए State (कौन सी फोटो दिख रही है)
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // 🚀 2. जब यूज़र फोटो स्वाइप करेगा, तो यह फंक्शन इंडेक्स (Index) बदल देगा
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveImageIndex(viewableItems[0].index);
    }
  }).current;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#FFD428" barStyle="dark-content" />
      
      {/* 🟨 YELLOW HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Feather name="arrow-left" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        
        <View style={styles.headerTitleRow}>
          {/* हेडर में हमेशा Array की पहली फोटो (Thumbnail) दिखेगी */}
          <Image source={{ uri: service.images?.[0] || service.image }} style={styles.headerSmallImage} />
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle} numberOfLines={1}>{service.title}</Text>
          </View>
        </View>

        {/* Rating Badge */}
        <View style={styles.headerRatingBadge}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <FontAwesome name="star" size={12} color="#1A1A1A" />
            <Text style={styles.headerRatingText}>{service.rating}</Text>
          </View>
          <Text style={styles.headerReviewText}>({service.reviews} Reviews)</Text>
        </View>
      </View>

      {/* ⬜ MAIN SCROLL CONTENT */}
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* 📸 1. Hero Image Slider */}
        <View style={styles.heroImageContainer}>
          <FlatList 
            data={service.images || [service.image]} // अगर पुराना डेटा है तो सिंगल इमेज लेगा
            keyExtractor={(_, index) => index.toString()}
            horizontal
            pagingEnabled // एक बार में पूरी एक फोटो स्वाइप होगी
            showsHorizontalScrollIndicator={false}
            onViewableItemsChanged={onViewableItemsChanged}
            viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={styles.heroImage} />
            )}
          />
          
          {/* 🎯 "1/3" वाला बैज सिर्फ तब दिखेगा जब फोटो 1 से ज़्यादा हों */}
          {service.images?.length > 1 && (
            <View style={styles.imageCountBadge}>
              <MaterialCommunityIcons name="image-multiple" size={12} color="#FFFFFF" />
              <Text style={styles.imageCountText}>{activeImageIndex + 1}/{service.images.length}</Text>
            </View>
          )}
        </View>

        {/* 🎯 Pagination Dots भी सिर्फ तब दिखेंगे जब फोटो 1 से ज़्यादा हों */}
        {service.images?.length > 1 && (
          <View style={styles.dotsRow}>
            {service.images.map((_, index) => (
              <View 
                key={index} 
                style={[styles.dot, activeImageIndex === index && styles.activeDot]} 
              />
            ))}
          </View>
        )}

        {/* 2. Title & Description */}
        <Text style={styles.mainTitle}>{service.title}</Text>
        <Text style={styles.mainDesc}>{service.desc}</Text>

        {/* 3. Universal Features Row */}
        <View style={styles.featuresRow}>
          <View style={styles.featureBox}>
            <View style={styles.featureIconBg}><MaterialCommunityIcons name="shield-check" size={16} color="#F5A623" /></View>
            <View>
              <Text style={styles.featureTitle}>100% Secure</Text>
              <Text style={styles.featureSub}>Safe & reliable</Text>
            </View>
          </View>
          <View style={styles.featureBox}>
            <View style={styles.featureIconBg}><MaterialCommunityIcons name="account-star" size={16} color="#F5A623" /></View>
            <View>
              <Text style={styles.featureTitle}>Verified Experts</Text>
              <Text style={styles.featureSub}>Trained professionals</Text>
            </View>
          </View>
          <View style={styles.featureBox}>
            <View style={styles.featureIconBg}><MaterialCommunityIcons name="certificate" size={16} color="#F5A623" /></View>
            <View>
              <Text style={styles.featureTitle}>Service Guarantee</Text>
              <Text style={styles.featureSub}>Satisfaction assured</Text>
            </View>
          </View>
        </View>

        {/* 4. Price & Time Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoCol}>
            <Text style={styles.infoLabel}>Service Charge</Text>
            <Text style={styles.infoValue}>₹{service.price}</Text>
            <Text style={styles.infoSub}>(Inclusive of all taxes)</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoCol}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Feather name="clock" size={14} color="#1A1A1A" style={{ marginRight: 5 }} />
              <Text style={styles.infoLabel}>Time Required</Text>
            </View>
            <Text style={styles.infoValue}>{service.time}</Text>
            <Text style={styles.infoSub}>On average</Text>
          </View>
        </View>

        {/* 5. Service Includes */}
        <Text style={styles.sectionTitle}>Service Includes</Text>
        <View style={styles.includesContainer}>
          {service.includes.map((item, index) => (
            <View key={index} style={styles.includeItem}>
              <MaterialCommunityIcons name="check-circle" size={16} color="#F5A623" style={{ marginRight: 8, marginTop: 2 }} />
              <Text style={styles.includeText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* 6. Universal "How It Works" */}
        <Text style={styles.sectionTitle}>How It Works</Text>
        <View style={styles.stepsRow}>
          <StepItem icon="calendar-check" title="1. Book" desc="Choose time" />
          <Feather name="chevron-right" size={16} color="#8E8E93" />
          <StepItem icon="account-hard-hat" title="2. Arrive" desc="On-time arrival" />
          <Feather name="chevron-right" size={16} color="#8E8E93" />
          <StepItem icon="tools" title="3. Complete Work" desc="Expert execution" />
          <Feather name="chevron-right" size={16} color="#8E8E93" />
          <StepItem icon="shield-check" title="4. Done" desc="Quality check" />
        </View>

        {/* 7. Customer Reviews */}
        <View style={styles.reviewHeader}>
          <Text style={styles.sectionTitle}>Customer Reviews</Text>
          <TouchableOpacity><Text style={styles.viewAllText}>View All</Text></TouchableOpacity>
        </View>
        
        <View style={styles.reviewCard}>
          <View style={styles.reviewTop}>
            <Image source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }} style={styles.reviewerImage} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.reviewerName}>Rahul Sharma</Text>
                <FontAwesome name="star" size={12} color="#F5A623" style={{ marginLeft: 8, marginRight: 4 }} />
                <Text style={styles.reviewScore}>5.0</Text>
              </View>
              <Text style={styles.reviewTime}>2 days ago</Text>
            </View>
          </View>
          <Text style={styles.reviewText}>
            Great service! The expert was on time and completed the work perfectly. Very professional and quick.
          </Text>
        </View>

      </ScrollView>

      {/* 🚀 STICKY BOTTOM BAR (Book Now) */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomPriceCol}>
          <Text style={styles.bottomLabel}>Service Charge</Text>
          <Text style={styles.bottomPrice}>₹{service.price}</Text>
          <Text style={styles.bottomSub}>(Inclusive of all taxes)</Text>
        </View>
        <TouchableOpacity style={styles.bookBtn}>
          <Text style={styles.bookBtnText}>Book Now</Text>
          <Feather name="arrow-right" size={18} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

// Helper Component for "How It Works"
function StepItem({ icon, title, desc }) {
  return (
    <View style={styles.stepItem}>
      <View style={styles.stepIconBg}>
        <MaterialCommunityIcons name={icon} size={20} color="#1A1A1A" />
      </View>
      <Text style={styles.stepTitle}>{title}</Text>
      <Text style={styles.stepDesc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFAFA' },
  
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFD428', paddingHorizontal: 15, paddingVertical: 12, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 12 },
  backBtn: { marginRight: 15 },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  headerSmallImage: { width: 40, height: 40, borderRadius: 8, marginRight: 10, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#FFEBBA' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  headerRatingBadge: { backgroundColor: 'rgba(255, 255, 255, 0.4)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: '#FFEBBA' },
  headerRatingText: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A', marginLeft: 4 },
  headerReviewText: { fontSize: 9, color: '#1A1A1A', marginTop: 2 },

  scrollContainer: { paddingHorizontal: 20, paddingTop: 15, paddingBottom: 120 }, 

  // Slider Styles Update
  heroImageContainer: { position: 'relative', borderRadius: 16, overflow: 'hidden', marginBottom: 15 },
  heroImage: { width: SCREEN_WIDTH - 40, height: 200, backgroundColor: '#E5E5EA' }, // Width fix for flatlist
  imageCountBadge: { position: 'absolute', bottom: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.6)', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  imageCountText: { color: '#FFFFFF', fontSize: 11, fontWeight: 'bold', marginLeft: 4 },
  
  dotsRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 20 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#E5E5EA', marginHorizontal: 3 },
  activeDot: { backgroundColor: '#FFD428', width: 15 }, // Active dot is wider

  mainTitle: { fontSize: 22, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 8 },
  mainDesc: { fontSize: 13, color: '#666666', lineHeight: 20, marginBottom: 20 },

  featuresRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  featureBox: { width: '31%', backgroundColor: '#FFFFFF', padding: 8, borderRadius: 12, borderWidth: 1, borderColor: '#F2F2F7', alignItems: 'center' },
  featureIconBg: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#FFF9E6', justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  featureTitle: { fontSize: 10, fontWeight: 'bold', color: '#1A1A1A', textAlign: 'center', marginBottom: 2 },
  featureSub: { fontSize: 9, color: '#8E8E93', textAlign: 'center' },

  infoCard: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 15, borderWidth: 1, borderColor: '#F2F2F7', marginBottom: 25, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  infoCol: { flex: 1 },
  divider: { width: 1, backgroundColor: '#F2F2F7', marginHorizontal: 15 },
  infoLabel: { fontSize: 12, color: '#1A1A1A', fontWeight: '600', marginBottom: 4 },
  infoValue: { fontSize: 20, fontWeight: '900', color: '#1A1A1A', marginBottom: 2 },
  infoSub: { fontSize: 10, color: '#00B894', fontWeight: '500' }, 

  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 15 },
  includesContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 25 },
  includeItem: { width: '50%', flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12, paddingRight: 10 },
  includeText: { fontSize: 12, color: '#1A1A1A', flex: 1, lineHeight: 18 },

  stepsRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 30 },
  stepItem: { alignItems: 'center', width: '22%' },
  stepIconBg: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#FFF9E6', justifyContent: 'center', alignItems: 'center', marginBottom: 8, borderWidth: 1, borderColor: '#FFEBBA' },
  stepTitle: { fontSize: 10, fontWeight: 'bold', color: '#1A1A1A', textAlign: 'center', marginBottom: 2, height: 28 },
  stepDesc: { fontSize: 9, color: '#8E8E93', textAlign: 'center' },

  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  viewAllText: { fontSize: 13, color: '#F5A623', fontWeight: 'bold' },
  reviewCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 15, borderWidth: 1, borderColor: '#F2F2F7', marginBottom: 20 },
  reviewTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  reviewerImage: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E5E5EA' },
  reviewerName: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A' },
  reviewScore: { fontSize: 12, fontWeight: 'bold', color: '#1A1A1A' },
  reviewTime: { fontSize: 11, color: '#8E8E93', marginTop: 2 },
  reviewText: { fontSize: 13, color: '#666666', lineHeight: 20 },

  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFFFFF', flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 15, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F2F2F7', elevation: 15, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, shadowOffset: { width: 0, height: -3 }, paddingBottom: Platform.OS === 'ios' ? 30 : 15 },
  bottomPriceCol: { flex: 1 },
  bottomLabel: { fontSize: 11, color: '#8E8E93', fontWeight: '500', marginBottom: 2 },
  bottomPrice: { fontSize: 22, fontWeight: '900', color: '#1A1A1A' },
  bottomSub: { fontSize: 9, color: '#00B894', fontWeight: '600', marginTop: 2 },
  bookBtn: { backgroundColor: '#FFD428', flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 30, borderRadius: 12 },
  bookBtnText: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A', marginRight: 8 }
});
