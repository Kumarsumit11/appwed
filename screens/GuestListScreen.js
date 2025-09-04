import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { getData, storeData } from '../data/storage';

const GuestListScreen = () => {
  const [guests, setGuests] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingGuest, setEditingGuest] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [rsvpStatus, setRsvpStatus] = useState('pending');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const loadGuests = async () => {
      const savedGuests = await getData('guests');
      if (savedGuests) {
        setGuests(savedGuests);
      }
    };
    
    loadGuests();
  }, []);

  const saveGuests = async (updatedGuests) => {
    setGuests(updatedGuests);
    await storeData('guests', updatedGuests);
  };

  const addGuest = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a name for the guest');
      return;
    }

    const newGuest = {
      id: editingGuest ? editingGuest.id : Date.now().toString(),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      rsvpStatus,
      dateAdded: editingGuest ? editingGuest.dateAdded : new Date().toISOString(),
    };

    let updatedGuests;
    if (editingGuest) {
      updatedGuests = guests.map(guest => 
        guest.id === editingGuest.id ? newGuest : guest
      );
    } else {
      updatedGuests = [...guests, newGuest];
    }

    saveGuests(updatedGuests);
    resetForm();
    setModalVisible(false);
  };

  const editGuest = (guest) => {
    setEditingGuest(guest);
    setName(guest.name);
    setEmail(guest.email || '');
    setPhone(guest.phone || '');
    setRsvpStatus(guest.rsvpStatus);
    setModalVisible(true);
  };

  const deleteGuest = (id) => {
    Alert.alert(
      'Delete Guest',
      'Are you sure you want to remove this guest?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedGuests = guests.filter(guest => guest.id !== id);
            saveGuests(updatedGuests);
          },
        },
      ]
    );
  };

  const updateRsvpStatus = (id, status) => {
    const updatedGuests = guests.map(guest =>
      guest.id === id ? { ...guest, rsvpStatus: status } : guest
    );
    saveGuests(updatedGuests);
  };

  const resetForm = () => {
    setEditingGuest(null);
    setName('');
    setEmail('');
    setPhone('');
    setRsvpStatus('pending');
  };

  const filteredGuests = guests.filter(guest => {
    if (filter === 'all') return true;
    return guest.rsvpStatus === filter;
  });

  const rsvpStats = {
    confirmed: guests.filter(g => g.rsvpStatus === 'confirmed').length,
    declined: guests.filter(g => g.rsvpStatus === 'declined').length,
    pending: guests.filter(g => g.rsvpStatus === 'pending').length,
    total: guests.length,
  };

  const renderGuestItem = ({ item }) => (
    <View style={styles.guestItem}>
      <View style={styles.guestInfo}>
        <Text style={styles.guestName}>{item.name}</Text>
        {item.email ? <Text style={styles.guestDetail}>{item.email}</Text> : null}
        {item.phone ? <Text style={styles.guestDetail}>{item.phone}</Text> : null}
      </View>
      
      <View style={styles.guestActions}>
        <TouchableOpacity 
          style={[
            styles.rsvpButton,
            item.rsvpStatus === 'confirmed' && styles.confirmedButton,
            item.rsvpStatus === 'declined' && styles.declinedButton,
            item.rsvpStatus === 'pending' && styles.pendingButton,
          ]}
          onPress={() => {
            const statuses = ['pending', 'confirmed', 'declined'];
            const currentIndex = statuses.indexOf(item.rsvpStatus);
            const nextStatus = statuses[(currentIndex + 1) % statuses.length];
            updateRsvpStatus(item.id, nextStatus);
          }}
        >
          <Text style={styles.rsvpButtonText}>
            {item.rsvpStatus.charAt(0).toUpperCase() + item.rsvpStatus.slice(1)}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={() => editGuest(item)}>
          <Icon name="edit" size={24} color="#2196f3" style={styles.actionIcon} />
        </TouchableOpacity>
        
        <TouchableOpacity onPress={() => deleteGuest(item.id)}>
          <Icon name="delete" size={24} color="#f44336" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Guest List</Text>
        <Text style={styles.subtitle}>Manage your wedding guests</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{rsvpStats.total}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, styles.confirmedStat]}>{rsvpStats.confirmed}</Text>
          <Text style={styles.statLabel}>Confirmed</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, styles.pendingStat]}>{rsvpStats.pending}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, styles.declinedStat]}>{rsvpStats.declined}</Text>
          <Text style={styles.statLabel}>Declined</Text>
        </View>
      </View>

      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Filter by RSVP status:</Text>
        <View style={styles.filterButtons}>
          {['all', 'confirmed', 'pending', 'declined'].map(status => (
            <TouchableOpacity
              key={status}
              style={[
                styles.filterButton,
                filter === status && styles.filterButtonActive,
              ]}
              onPress={() => setFilter(status)}
            >
              <Text style={[
                styles.filterButtonText,
                filter === status && styles.filterButtonTextActive,
              ]}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredGuests}
        renderItem={renderGuestItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.guestList}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Icon name="people" size={50} color="#ccc" />
            <Text style={styles.emptyStateText}>No guests yet</Text>
            <Text style={styles.emptyStateSubtext}>Add your first guest to get started</Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          resetForm();
          setModalVisible(true);
        }}
      >
        <Icon name="add" size={30} color="white" />
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
          resetForm();
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editingGuest ? 'Edit Guest' : 'Add Guest'}
            </Text>
            
            <ScrollView style={styles.modalScroll}>
              <Text style={styles.inputLabel}>Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="Guest name"
                value={name}
                onChangeText={setName}
              />
              
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="Email address"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              
              <Text style={styles.inputLabel}>Phone</Text>
              <TextInput
                style={styles.input}
                placeholder="Phone number"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
              
              <Text style={styles.inputLabel}>RSVP Status</Text>
              <View style={styles.radioGroup}>
                {['pending', 'confirmed', 'declined'].map(status => (
                  <TouchableOpacity
                    key={status}
                    style={styles.radioOption}
                    onPress={() => setRsvpStatus(status)}
                  >
                    <View style={styles.radioCircle}>
                      {rsvpStatus === status && <View style={styles.radioDot} />}
                    </View>
                    <Text style={styles.radioLabel}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setModalVisible(false);
                  resetForm();
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.saveGuestButton}
                onPress={addGuest}
              >
                <Text style={styles.saveGuestButtonText}>
                  {editingGuest ? 'Update' : 'Add'} Guest
                </Text>
              </TouchableOpacity>
            </View>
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  confirmedStat: {
    color: '#4caf50',
  },
  pendingStat: {
    color: '#ff9800',
  },
  declinedStat: {
    color: '#f44336',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  filterContainer: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  filterButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
    marginBottom: 10,
  },
  filterButtonActive: {
    backgroundColor: '#d81b60',
  },
  filterButtonText: {
    color: '#666',
  },
  filterButtonTextActive: {
    color: 'white',
  },
  guestList: {
    padding: 15,
    flexGrow: 1,
  },
  guestItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  guestInfo: {
    flex: 1,
  },
  guestName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  guestDetail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  guestActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rsvpButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    marginRight: 10,
  },
  confirmedButton: {
    backgroundColor: '#e8f5e9',
  },
  declinedButton: {
    backgroundColor: '#ffebee',
  },
  pendingButton: {
    backgroundColor: '#fff3e0',
  },
  rsvpButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  actionIcon: {
    marginRight: 10,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 10,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginTop: 5,
  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#d81b60',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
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
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  modalScroll: {
    maxHeight: '70%',
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
  radioGroup: {
    marginBottom: 20,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#d81b60',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#d81b60',
  },
  radioLabel: {
    fontSize: 16,
    color: '#333',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  cancelButton: {
    flex: 1,
    padding: 12,
    borderRadius: 5,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#666',
    fontWeight: 'bold',
  },
  saveGuestButton: {
    flex: 1,
    padding: 12,
    borderRadius: 5,
    backgroundColor: '#d81b60',
    marginLeft: 10,
    alignItems: 'center',
  },
  saveGuestButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default GuestListScreen;