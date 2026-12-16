import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Dimensions, Platform } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  interpolate,
} from 'react-native-reanimated';
import { MapPin, Star, DollarSign, Clock, Utensils } from 'lucide-react-native';
import { useLocalSearchParams } from 'expo-router';
import Constants from 'expo-constants';

const apiKey = Constants.expoConfig?.extra?.GOOGLE_PLACES_API_KEY;
const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = Platform.OS === 'web' ? Math.min(400, SCREEN_WIDTH * 0.9) : SCREEN_WIDTH * 0.9;
const SWIPE_THRESHOLD = CARD_WIDTH * 0.3;

interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  priceRange: number;
  cuisine: string;
  distance: string;
  address: string;
  openUntil: string;
}

const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: 'The Rustic Kitchen',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    rating: 4.5,
    priceRange: 2,
    cuisine: 'Modern American',
    distance: '0.5 miles',
    address: '123 Main St, City',
    openUntil: '10:00 PM',
  },
  {
    id: '2',
    name: 'Sushi Master',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80',
    rating: 4.8,
    priceRange: 3,
    cuisine: 'Japanese',
    distance: '0.8 miles',
    address: '456 Oak Ave, City',
    openUntil: '11:00 PM',
  },
  {
    id: '3',
    name: 'La Piazza',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    rating: 4.6,
    priceRange: 3,
    cuisine: 'Italian',
    distance: '1.2 miles',
    address: '789 Pine St, City',
    openUntil: '9:30 PM',
  },
];

export default function DiscoverScreen() {

  const { sessionName,date} = useLocalSearchParams();
  const [currentIndex, setCurrentIndex] = useState(0);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const rotate = useSharedValue(0);
  const likeOpacity = useSharedValue(0);
  const nopeOpacity = useSharedValue(0);
  const parsedDate = date ? new Date(date as string) : null;

  const formattedDate = parsedDate?.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % mockRestaurants.length);
    translateX.value = 0;
    translateY.value = 0;
    rotate.value = 0;
    likeOpacity.value = 0;
    nopeOpacity.value = 0;
  };

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
      rotate.value = (event.translationX / CARD_WIDTH) * 20;

      // Update like/nope opacity based on swipe direction
      likeOpacity.value = event.translationX > 0 ? interpolate(
        event.translationX,
        [0, CARD_WIDTH * 0.4],
        [0, 1]
      ) : 0;

      nopeOpacity.value = event.translationX < 0 ? interpolate(
        Math.abs(event.translationX),
        [0, CARD_WIDTH * 0.4],
        [0, 1]
      ) : 0;
    })
    .onEnd((event) => {
      const swipedRight = event.translationX > SWIPE_THRESHOLD;
      const swipedLeft = event.translationX < -SWIPE_THRESHOLD;

      if (swipedRight || swipedLeft) {
        const direction = swipedRight ? 1 : -1;
        translateX.value = withSpring(direction * CARD_WIDTH * 1.5);
        translateY.value = withSpring(0);
        rotate.value = withSpring(direction * 45);
        runOnJS(nextCard)();
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
        rotate.value = withSpring(0);
        likeOpacity.value = withSpring(0);
        nopeOpacity.value = withSpring(0);
      }
    });

  const cardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  const likeStyle = useAnimatedStyle(() => ({
    opacity: likeOpacity.value,
    transform: [
      { scale: interpolate(likeOpacity.value, [0, 1], [0.8, 1]) },
    ],
  }));

  const nopeStyle = useAnimatedStyle(() => ({
    opacity: nopeOpacity.value,
    transform: [
      { scale: interpolate(nopeOpacity.value, [0, 1], [0.8, 1]) },
    ],
  }));

  const restaurant = mockRestaurants[currentIndex];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{sessionName  ?? 'Discover'}</Text>
      {formattedDate && <Text style={{ marginTop: 10 }}>{formattedDate}</Text>}
      <View style={styles.cardContainer}>
        <GestureDetector gesture={gesture}>
          <Animated.View style={[styles.card, cardStyle]}>
            <Image source={{ uri: restaurant.image }} style={styles.image} />
            <Animated.View style={[styles.likeStamp, likeStyle]}>
              <Text style={styles.stampText}>LIKE</Text>
            </Animated.View>
            <Animated.View style={[styles.nopeStamp, nopeStyle]}>
              <Text style={styles.stampText}>NOPE</Text>
            </Animated.View>
            <View style={styles.cardContent}>
              <Text style={styles.name}>{restaurant.name}</Text>
              <View style={styles.infoRow}>
                <View style={styles.ratingContainer}>
                  <Star size={16} color="#FFD700" fill="#FFD700" />
                  <Text style={styles.rating}>{restaurant.rating}</Text>
                </View>
                <View style={styles.priceContainer}>
                  {Array(restaurant.priceRange).fill(0).map((_, i) => (
                    <DollarSign key={i} size={16} color="#4CAF50" />
                  ))}
                </View>
              </View>
              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Utensils size={16} color="#666666" />
                  <Text style={styles.infoText}>{restaurant.cuisine}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Clock size={16} color="#666666" />
                  <Text style={styles.infoText}>Until {restaurant.openUntil}</Text>
                </View>
              </View>
              <View style={styles.locationContainer}>
                <MapPin size={16} color="#666666" />
                <Text style={styles.distance}>{restaurant.distance}</Text>
                <Text style={styles.dot}>•</Text>
                <Text style={styles.address}>{restaurant.address}</Text>
              </View>
            </View>
          </Animated.View>
        </GestureDetector>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    paddingTop: Platform.OS === 'web' ? 40 : 60,
  },
  header: {
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    marginTop: 20,
    color: '#1a1a1a',
  },
  cardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: CARD_WIDTH,
    width: '100%',
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: 'white',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: 300,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  cardContent: {
    padding: 20,
  },
  name: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  rating: {
    marginLeft: 4,
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#1a1a1a',
  },
  priceContainer: {
    flexDirection: 'row',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  infoText: {
    marginLeft: 4,
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#666666',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  distance: {
    marginLeft: 4,
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#666666',
  },
  dot: {
    marginHorizontal: 6,
    color: '#666666',
  },
  address: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#666666',
  },
  likeStamp: {
    position: 'absolute',
    top: '40%',
    right: '10%',
    transform: [{ rotate: '15deg' }],
    borderWidth: 4,
    borderColor: '#4CAF50',
    borderRadius: 8,
    padding: 8,
    zIndex: 1,
  },
  nopeStamp: {
    position: 'absolute',
    top: '40%',
    left: '10%',
    transform: [{ rotate: '-15deg' }],
    borderWidth: 4,
    borderColor: '#FF4B4B',
    borderRadius: 8,
    padding: 8,
    zIndex: 1,
  },
  stampText: {
    fontSize: 32,
    fontFamily: 'Inter_700Bold',
    color: '#FF4B4B',
  },
});