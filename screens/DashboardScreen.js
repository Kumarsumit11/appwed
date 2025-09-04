import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { getData } from '../data/storage';

const DashboardScreen = ({ navigation }) => {
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      const userData = await getData('userData');
      if (userData && userData.name) {
        setUserName(userData.name);
      }
    };
    
    fetchUserData();
  }, []);

  const menuItems = [
    {
      id: '1',
      title: 'Wedding Checklist',
      icon: 'checklist',
      screen: 'Checklist',
      color: '#ff7675',
    },
    {
      id: '2',
      title: 'Venues',
      icon: 'location-city',
      screen: 'Venues',
      color: '#74b9ff',
    },
    {
      id: '3',
      title: 'Budget Calculator',
      icon: 'calculate',
      screen: 'Budget',
      color: '#55efc4',
    },
    {
      id: '4',
      title: 'Guest List',
      icon: 'people',
      screen: 'GuestList',
      color: '#ffeaa7',
    },
  ];

  return (
    <ImageBackground 
      source={require('../assets/das.jpg')} 
      style={styles.background}
    >
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello, {userName}</Text>
          <Text style={styles.subtitle}>Let's plan your perfect wedding</Text>
        </View>
        
        <View style={styles.menuContainer}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.menuItem, { backgroundColor: item.color }]}
              onPress={() => navigation.navigate(item.screen)}
            >
              <Icon name={item.icon} size={30} color="#fff" />
              <Text style={styles.menuItemText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <View style={styles.quoteContainer}>
          <Text style={styles.quote}>
            "A successful marriage requires falling in love many times, always with the same person."
          </Text>
          <Text style={styles.quoteAuthor}>- Mignon McLaughlin</Text>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.8,
  },
  menuContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 20,
  },
  menuItem: {
    width: '48%',
    height: 150,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuItemText: {
    color: 'white',
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },
  quoteContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    margin: 20,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  quote: {
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 10,
    color: '#333',
  },
  quoteAuthor: {
    textAlign: 'right',
    color: '#888',
  },
});

export default DashboardScreen;