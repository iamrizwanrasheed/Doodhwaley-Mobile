import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {Check} from 'phosphor-react-native';
import styles from './styles';

const Checkbox = ({label, checked, onChange}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onChange(!checked)}>
      <View style={[styles.checkbox, checked && styles.checked]}>
        {checked && <Check size={16} color="#fff" />}
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

export default Checkbox;
