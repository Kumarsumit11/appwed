import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { getData, storeData } from '../data/storage';

const BudgetScreen = () => {
  const [totalBudget, setTotalBudget] = useState('');
  const [allocations, setAllocations] = useState({
    venue: 40,
    catering: 20,
    photography: 10,
    attire: 10,
    decoration: 10,
    miscellaneous: 10,
  });

  useEffect(() => {
    const loadBudgetData = async () => {
      const savedBudget = await getData('budget');
      if (savedBudget) {
        setTotalBudget(savedBudget.totalBudget.toString());
        setAllocations(savedBudget.allocations);
      }
    };
    
    loadBudgetData();
  }, []);

  const saveBudget = async () => {
    if (!totalBudget || isNaN(totalBudget) || parseFloat(totalBudget) <= 0) {
      Alert.alert('Error', 'Please enter a valid budget amount');
      return;
    }

    const budgetData = {
      totalBudget: parseFloat(totalBudget),
      allocations: allocations,
    };

    await storeData('budget', budgetData);
    Alert.alert('Success', 'Budget saved successfully!');
  };

  const calculateAmount = (percentage) => {
    if (!totalBudget || isNaN(totalBudget)) return 0;
    return (parseFloat(totalBudget) * percentage / 100).toFixed(2);
  };

  const updateAllocation = (category, value) => {
    const newValue = parseInt(value) || 0;
    
    // Calculate current total excluding the category we're updating
    const currentTotal = Object.entries(allocations)
      .filter(([key]) => key !== category)
      .reduce((sum, [, value]) => sum + value, 0);
    
    // Ensure the new value doesn't make the total exceed 100%
    if (currentTotal + newValue > 100) {
      Alert.alert('Error', 'Total allocation cannot exceed 100%');
      return;
    }
    
    setAllocations(prev => ({
      ...prev,
      [category]: newValue,
    }));
  };

  const allocationCategories = [
    { key: 'venue', label: 'Venue', icon: 'location-city', color: '#ff7675' },
    { key: 'catering', label: 'Catering', icon: 'restaurant', color: '#74b9ff' },
    { key: 'photography', label: 'Photography', icon: 'camera-alt', color: '#55efc4' },
    { key: 'attire', label: 'Attire', icon: 'checkroom', color: '#ffeaa7' },
    { key: 'decoration', label: 'Decoration', icon: 'spa', color: '#a29bfe' },
    { key: 'miscellaneous', label: 'Miscellaneous', icon: 'card-giftcard', color: '#fd79a8' },
  ];

  const totalAllocation = Object.values(allocations).reduce((sum, value) => sum + value, 0);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Budget Calculator</Text>
        <Text style={styles.subtitle}>Plan your wedding expenses</Text>
      </View>

      <View style={styles.budgetInputContainer}>
        <Text style={styles.inputLabel}>Total Wedding Budget ($)</Text>
        <TextInput
          style={styles.budgetInput}
          placeholder="Enter your total budget"
          value={totalBudget}
          onChangeText={setTotalBudget}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.allocationHeader}>
        <Text style={styles.sectionTitle}>Budget Allocation</Text>
        <Text style={[
          styles.totalAllocation,
          { color: totalAllocation === 100 ? '#4caf50' : '#f44336' }
        ]}>
          Total: {totalAllocation}%
        </Text>
      </View>

      {allocationCategories.map((category) => (
        <View key={category.key} style={styles.allocationItem}>
          <View style={styles.categoryHeader}>
            <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
              <Icon name={category.icon} size={20} color="white" />
            </View>
            <Text style={styles.categoryLabel}>{category.label}</Text>
          </View>
          
          <View style={styles.allocationControls}>
            <TextInput
              style={styles.percentageInput}
              value={allocations[category.key].toString()}
              onChangeText={(value) => updateAllocation(category.key, value)}
              keyboardType="numeric"
            />
            <Text style={styles.percentageSymbol}>%</Text>
            <Text style={styles.amountText}>
              ${calculateAmount(allocations[category.key])}
            </Text>
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.saveButton} onPress={saveBudget}>
        <Text style={styles.saveButtonText}>Save Budget</Text>
      </TouchableOpacity>

      {totalBudget && (
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Budget Summary</Text>
          {allocationCategories.map((category) => (
            <View key={category.key} style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>{category.label}</Text>
              <Text style={styles.summaryValue}>
                ${calculateAmount(allocations[category.key])} ({allocations[category.key]}%)
              </Text>
            </View>
          ))}
          <View style={styles.summaryTotal}>
            <Text style={styles.summaryTotalLabel}>Total</Text>
            <Text style={styles.summaryTotalValue}>${totalBudget}</Text>
          </View>
        </View>
      )}
    </ScrollView>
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
  budgetInputContainer: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  budgetInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 15,
    fontSize: 18,
  },
  allocationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalAllocation: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  allocationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  categoryLabel: {
    fontSize: 16,
    color: '#333',
  },
  allocationControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  percentageInput: {
    width: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 5,
    textAlign: 'center',
    marginRight: 5,
  },
  percentageSymbol: {
    marginRight: 15,
    color: '#666',
  },
  amountText: {
    minWidth: 80,
    textAlign: 'right',
    color: '#666',
  },
  saveButton: {
    backgroundColor: '#d81b60',
    margin: 20,
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  summaryContainer: {
    margin: 20,
    padding: 20,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    textAlign: 'center',
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    color: '#666',
  },
  summaryValue: {
    color: '#333',
    fontWeight: '500',
  },
  summaryTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  summaryTotalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  summaryTotalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#d81b60',
  },
});

export default BudgetScreen;