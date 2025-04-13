import { StyleSheet, Text, View } from 'react-native';
import { Link, router } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Image } from 'react-native';

export default function OnboardingScreen() {
  return (
    <View style={styles.container}>
      <Animated.View entering={FadeIn.duration(1000)} style={styles.content}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800' }}
          style={styles.image}
        />
        <Text style={styles.title}>Koba Eats</Text>
        <Text style={styles.subtitle}>Find your next favorite dining spot.</Text>
        
        <View style={styles.buttonContainer}>
          <Link href="/(onboarding)/create" style={styles.button}>
            <Text style={styles.buttonText} >Get Started</Text>
          </Link>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 100,
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Inter-Bold',
    marginBottom: 10,
    color: '#67AE6E',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontFamily: 'Inter-Regular',
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#328E6E',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
  },
});