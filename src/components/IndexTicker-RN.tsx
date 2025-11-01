import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';

const IndexTicker = () => {
  const indices = [
    {name: 'NIFTY 50', value: '19,674.25', change: '+94.35', isPositive: true},
    {name: 'SENSEX', value: '65,721.50', change: '+312.45', isPositive: true},
    {name: 'NIFTY BANK', value: '44,523.15', change: '-123.45', isPositive: false},
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}>
      {indices.map((index, i) => (
        <View key={i} style={styles.indexItem}>
          <Text style={styles.indexName}>{index.name}</Text>
          <Text style={styles.indexValue}>{index.value}</Text>
          <Text
            style={[
              styles.indexChange,
              index.isPositive ? styles.positive : styles.negative,
            ]}>
            {index.change}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    backgroundColor: '#ffffff',
    paddingVertical: 8,
  },
  indexItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  indexName: {
    fontSize: 11,
    color: '#6b7280',
    marginBottom: 2,
  },
  indexValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 2,
  },
  indexChange: {
    fontSize: 12,
  },
  positive: {
    color: '#10b981',
  },
  negative: {
    color: '#ef4444',
  },
});

export default IndexTicker;
