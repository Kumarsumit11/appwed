import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { weddingVenues } from '../data/dummyData';

const VenuesScreen = () => {
  const [venues] = useState(weddingVenues);
  const [filteredVenues, setFilteredVenues] = useState(weddingVenues);
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [minBudget, setMinBudget] = useState('');
  const [maxBudget, setMaxBudget] = useState('');
  const [minCapacity, setMinCapacity] = useState('');

  const filterVenues = () => {
    let filtered = venues;
    
    // Filter by budget
    if (minBudget) {
      const min = parseInt(minBudget);
      filtered = filtered.filter(venue => {
        const priceLevel = venue.priceRange.length;
        return priceLevel >= min;
      });
    }
    
    if (maxBudget) {
      const max = parseInt(maxBudget);
      filtered = filtered.filter(venue => {
        const priceLevel = venue.priceRange.length;
        return priceLevel <= max;
      });
    }
    
    // Filter by capacity
    if (minCapacity) {
      const minCap = parseInt(minCapacity);
      filtered = filtered.filter(venue => {
        const capacity = parseInt(venue.capacity);
        return capacity >= minCap;
      });
    }
    
    setFilteredVenues(filtered);
  };

  const resetFilters = () => {
    setMinBudget('');
    setMaxBudget('');
    setMinCapacity('');
    setFilteredVenues(venues);
  };

  const openVenueDetails = (venue) => {
    setSelectedVenue(venue);
    setModalVisible(true);
  };

  const renderVenueItem = ({ item }) => (
    <TouchableOpacity
      style={styles.venueCard}
      onPress={() => openVenueDetails(item)}
    >
      <Image source={item.image} style={styles.venueImage} />
      <View style={styles.venueInfo}>
        <Text style={styles.venueName}>{item.name}</Text>
        <View style={styles.venueDetails}>
          <Icon name="location-on" size={16} color="#888" />
          <Text style={styles.venueLocation}>{item.location}</Text>
        </View>
        <View style={styles.venueDetails}>
          <Icon name="attach-money" size={16} color="#888" />
          <Text style={styles.venuePrice}>{item.priceRange}</Text>
        </View>
        <View style={styles.venueDetails}>
          <Icon name="people" size={16} color="#888" />
          <Text style={styles.venueCapacity}>{item.capacity}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wedding Venues</Text>
        <Text style={styles.subtitle}>Find your perfect venue</Text>
      </View>

      <View style={styles.filterContainer}>
        <Text style={styles.filterTitle}>Filter Options</Text>
        
        <View style={styles.filterRow}>
          <View style={styles.filterInput}>
            <Text style={styles.filterLabel}>Min Budget ($-$$$$)</Text>
            <TextInput
              style={styles.input}
              placeholder="1"
              value={minBudget}
              onChangeText={setMinBudget}
              keyboardType="numeric"
            />
          </View>
          
          <View style={styles.filterInput}>
            <Text style={styles.filterLabel}>Max Budget ($-$$$$)</Text>
            <TextInput
              style={styles.input}
              placeholder="4"
              value={maxBudget}
              onChangeText={setMaxBudget}
              keyboardType="numeric"
            />
          </View>
        </View>
        
        <View style={styles.filterRow}>
          <View style={styles.filterInput}>
            <Text style={styles.filterLabel}>Min Capacity</Text>
            <TextInput
              style={styles.input}
              placeholder="100"
              value={minCapacity}
              onChangeText={setMinCapacity}
              keyboardType="numeric"
            />
          </View>
        </View>
        
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.filterButton} onPress={filterVenues}>
            <Text style={styles.filterButtonText}>Apply Filters</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.resetButton} onPress={resetFilters}>
            <Text style={styles.resetButtonText}>Reset</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredVenues}
        renderItem={renderVenueItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.venueList}
      />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selectedVenue && (
              <>
                <Image source={selectedVenue.image} style={styles.modalImage} />
                <ScrollView style={styles.modalScroll}>
                  <Text style={styles.modalTitle}>{selectedVenue.name}</Text>
                  
                  <View style={styles.modalDetail}>
                    <Icon name="location-on" size={20} color="#d81b60" />
                    <Text style={styles.modalText}>{selectedVenue.location}</Text>
                  </View>
                  
                  <View style={styles.modalDetail}>
                    <Icon name="attach-money" size={20} color="#d81b60" />
                    <Text style={styles.modalText}>{selectedVenue.priceRange}</Text>
                  </View>
                  
                  <View style={styles.modalDetail}>
                    <Icon name="people" size={20} color="#d81b60" />
                    <Text style={styles.modalText}>{selectedVenue.capacity}</Text>
                  </View>
                  
                  <Text style={styles.modalDescription}>
                    {selectedVenue.description}
                  </Text>
                </ScrollView>
                
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    backgroundColor: '#f8bbd0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  filterContainer: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  filterInput: {
    flex: 1,
    marginHorizontal: 5,
  },
  filterLabel: {
    fontSize: 14,
    marginBottom: 5,
    color: '#666',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    height: 40,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  filterButton: {
    flex: 1,
    backgroundColor: '#d81b60',
    padding: 12,
    borderRadius: 5,
    marginRight: 10,
    alignItems: 'center',
  },
  filterButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  resetButton: {
    flex: 1,
    backgroundColor: '#ccc',
    padding: 12,
    borderRadius: 5,
    marginLeft: 10,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#333',
    fontWeight: 'bold',
  },
  venueList: {
    padding: 20,
  },
  venueCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: 'hidden',
  },
  venueImage: {
    width: '100%',
    height: 200,
  },
  venueInfo: {
    padding: 15,
  },
  venueName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  venueDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  venueLocation: {
    marginLeft: 5,
    color: '#666',
  },
  venuePrice: {
    marginLeft: 5,
    color: '#666',
  },
  venueCapacity: {
    marginLeft: 5,
    color: '#666',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    maxHeight: '80%',
  },
  modalImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
  },
  modalScroll: {
    maxHeight: 300,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    textAlign: 'center',
  },
  modalDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  modalDescription: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
    marginTop: 15,
  },
  closeButton: {
    backgroundColor: '#d81b60',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 15,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default VenuesScreen;