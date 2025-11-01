import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

interface StockItemProps {
  symbol: string;
  exchange: string;
  price: string;
  change: string;
  changePercent: string;
  isPositive: boolean;
}

const StockItem = ({
  symbol,
  exchange,
  price,
  change,
  changePercent,
  isPositive,
}: StockItemProps) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.symbol}>{symbol}</Text>
        <Text style={styles.exchange}>{exchange}</Text>
      </View>
      <View style={styles.priceContainer}>
        <Text style={styles.price}>{price}</Text>
        <Text style={[styles.change, isPositive ? styles.positive : styles.negative]}>
          {change} ({changePercent})
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    backgroundColor: '#ffffff',
  },
  symbol: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
  },
  exchange: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
  },
  change: {
    fontSize: 12,
    marginTop: 2,
  },
  positive: {
    color: '#10b981',
  },
  negative: {
    color: '#ef4444',
  },
});

export default StockItem;
