import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {useCart} from '../../hooks/useCart';
import {useRoute} from '@react-navigation/native';
import styles from './styles';

export default function CartSummary({appNavigation}) {
  const {totalItems, totalPrice} = useCart();

  const route = useRoute() || {};

  // Only show on Home screen and CategoryProducts screen
  const shouldShow =
    route.name === 'HomeTab' || route.name === 'CategoryProducts';

  const handleViewCart = () => {
    if (appNavigation.navigate) {
      appNavigation.navigate('Cart');
    } else {
      console.warn('Navigation object not available');
    }
  };

  if (totalItems === 0 || !shouldShow) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.detailsContainer}>
        <Text style={styles.itemCount}>{totalItems} items</Text>
        <Text style={styles.totalPrice}>${totalPrice.toFixed(2)}</Text>
      </View>
      <TouchableOpacity style={styles.viewCartButton} onPress={handleViewCart}>
        <Text style={styles.viewCartText}>View Cart</Text>
      </TouchableOpacity>
    </View>
  );
}
