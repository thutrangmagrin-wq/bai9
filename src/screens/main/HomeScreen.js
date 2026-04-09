import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  FlatList,
  TouchableOpacity,
} from 'react-native';

const CATEGORIES = [
  { id: '1', name: 'Pizza', emoji: '🍕' },
  { id: '2', name: 'Burgers', emoji: '🍔' },
  { id: '3', name: 'Steak', emoji: '🥩' },
  { id: '4', name: 'Sushi', emoji: '🍣' },
];

const POPULAR_ITEMS = [
  { id: '1', name: 'Food 1', restaurant: 'Viet Nam', price: '$1', image: '🍽️' },
  { id: '2', name: 'Food 2', restaurant: 'Asia', price: '$3', image: '🥗' },
];

const SALE_ITEMS = [
  { id: '1', name: 'Food 1', price: '$5', discount: '10%', image: '🍕' },
  { id: '2', name: 'Food 2', price: '$4', discount: '20%', image: '🥘' },
];

export function HomeScreen({ navigation }) {
  const [search, setSearch] = useState('');

  const renderCategory = ({ item }) => (
    <View style={styles.categoryItem}>
      <Text style={styles.categoryEmoji}>{item.emoji}</Text>
      <Text style={styles.categoryName}>{item.name}</Text>
    </View>
  );

  const renderFoodItem = ({ item }) => (
    <TouchableOpacity
      style={styles.foodItem}
      onPress={() => navigation.navigate('FoodDetail', { foodId: item.id })}
    >
      <Text style={styles.foodImage}>{item.image}</Text>
      <View style={styles.foodInfo}>
        <Text style={styles.foodName}>{item.name}</Text>
        <Text style={styles.foodRestaurant}>{item.restaurant}</Text>
        <Text style={styles.foodPrice}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderSaleItem = ({ item }) => (
    <TouchableOpacity style={styles.saleItem}>
      <View style={styles.saleImageContainer}>
        <Text style={styles.saleImage}>{item.image}</Text>
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{item.discount} OFF</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explorer</Text>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>📍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for meals or area"
          value={search}
          onChangeText={setSearch}
        />
        <Text style={styles.searchIconRight}>🔍</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Categories</Text>
          <Text style={styles.filterIcon}>🔽 Filter</Text>
        </View>
        <FlatList
          data={CATEGORIES}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id}
          horizontal
          scrollEnabled={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Items</Text>
          <Text style={styles.viewAll}>View all</Text>
        </View>
        <FlatList
          data={POPULAR_ITEMS}
          renderItem={renderFoodItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Sale-off Items</Text>
          <Text style={styles.viewAll}>View all</Text>
        </View>
        <FlatList
          data={SALE_ITEMS}
          renderItem={renderSaleItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={styles.saleItemsRow}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
  },
  searchIconRight: {
    fontSize: 18,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  filterIcon: {
    fontSize: 14,
    color: '#FFA500',
    fontWeight: '600',
  },
  viewAll: {
    fontSize: 14,
    color: '#FFA500',
    fontWeight: '600',
  },
  categoriesList: {
    gap: 12,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 12,
  },
  categoryEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  foodItem: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    overflow: 'hidden',
  },
  foodImage: {
    fontSize: 60,
    width: 100,
    height: 100,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  foodInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  foodName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  foodRestaurant: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  foodPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 8,
  },
  saleItemsRow: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  saleItem: {
    flex: 1,
    marginHorizontal: 6,
  },
  saleImageContainer: {
    position: 'relative',
    height: 120,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
  },
  saleImage: {
    fontSize: 60,
    textAlign: 'center',
    textAlignVertical: 'center',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FF0000',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  discountText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
