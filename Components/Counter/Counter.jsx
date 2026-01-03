import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {Minus, Plus, Trash} from 'phosphor-react-native';
import styles from './styles';
function Counter({handleDecrement, handleIncrement, quantity, width}) {
  return (
    <View style={[styles.quantityBox, {width: width}]}>
      <TouchableOpacity onPress={handleDecrement} style={styles.qtyButton}>
        {quantity > 1 ? (
          <Text style={styles.qtySymbol}>-</Text>
        ) : (
          <Trash size={20} color="#fff" />
        )}
      </TouchableOpacity>
      <View style={styles.qtyDisplay}>
        <Text style={styles.qtyText}>{quantity}</Text>
      </View>
      <TouchableOpacity onPress={handleIncrement} style={styles.qtyButton}>
        <Text style={styles.qtySymbol}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

export default Counter;
