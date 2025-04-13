import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { useState } from 'react';

interface FilterOption {
  id: string;
  label: string;
}

const cuisineTypes: FilterOption[] = [
  { id: 'italian', label: 'Italian' },
  { id: 'japanese', label: 'Japanese' },
  { id: 'mexican', label: 'Mexican' },
  { id: 'indian', label: 'Indian' },
  { id: 'thai', label: 'Thai' },
  { id: 'american', label: 'American' },
];

const dietaryRestrictions: FilterOption[] = [
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'gluten_free', label: 'Gluten Free' },
  { id: 'halal', label: 'Halal' },
  { id: 'kosher', label: 'Kosher' },
];

export default function FiltersScreen() {
  const [priceRange, setPriceRange] = useState<number[]>([1, 4]);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [openNow, setOpenNow] = useState(true);

  const toggleCuisine = (id: string) => {
    setSelectedCuisines(prev =>
      prev.includes(id)
        ? prev.filter(c => c !== id)
        : [...prev, id]
    );
  };

  const toggleDietary = (id: string) => {
    setSelectedDietary(prev =>
      prev.includes(id)
        ? prev.filter(d => d !== id)
        : [...prev, id]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Filters</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Price Range</Text>
        <View style={styles.priceButtons}>
          {[1, 2, 3, 4].map(price => (
            <TouchableOpacity
              key={price}
              style={[
                styles.priceButton,
                priceRange.includes(price) && styles.priceButtonActive
              ]}
              onPress={() => setPriceRange([price, price])}>
              <Text style={[
                styles.priceButtonText,
                priceRange.includes(price) && styles.priceButtonTextActive
              ]}>
                {'$'.repeat(price)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cuisine Types</Text>
        <View style={styles.optionsGrid}>
          {cuisineTypes.map(cuisine => (
            <TouchableOpacity
              key={cuisine.id}
              style={[
                styles.optionButton,
                selectedCuisines.includes(cuisine.id) && styles.optionButtonActive
              ]}
              onPress={() => toggleCuisine(cuisine.id)}>
              <Text style={[
                styles.optionButtonText,
                selectedCuisines.includes(cuisine.id) && styles.optionButtonTextActive
              ]}>
                {cuisine.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Dietary Restrictions</Text>
        <View style={styles.optionsGrid}>
          {dietaryRestrictions.map(restriction => (
            <TouchableOpacity
              key={restriction.id}
              style={[
                styles.optionButton,
                selectedDietary.includes(restriction.id) && styles.optionButtonActive
              ]}
              onPress={() => toggleDietary(restriction.id)}>
              <Text style={[
                styles.optionButtonText,
                selectedDietary.includes(restriction.id) && styles.optionButtonTextActive
              ]}>
                {restriction.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Open Now</Text>
          <Switch
            value={openNow}
            onValueChange={setOpenNow}
            trackColor={{ false: '#E5E5E5', true: '#FF4B4B' }}
            thumbColor={openNow ? '#FFFFFF' : '#FFFFFF'}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.applyButton}>
        <Text style={styles.applyButtonText}>Apply Filters</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    fontSize: 28,
    fontFamily: 'Inter_600SemiBold',
    color: '#1a1a1a',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  section: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  priceButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  priceButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    alignItems: 'center',
  },
  priceButtonActive: {
    backgroundColor: '#328E6E',
    borderColor: '#328E6E',
  },
  priceButtonText: {
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    color: '#666666',
  },
  priceButtonTextActive: {
    color: 'white',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  optionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  optionButtonActive: {
    backgroundColor: '#328E6E',
    borderColor: '#328E6E',
  },
  optionButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#666666',
  },
  optionButtonTextActive: {
    color: 'white',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchLabel: {
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    color: '#1a1a1a',
  },
  applyButton: {
    backgroundColor: '#328E6E',
    marginHorizontal: 20,
    marginBottom: 40,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  applyButtonText: {
    color: 'white',
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
});