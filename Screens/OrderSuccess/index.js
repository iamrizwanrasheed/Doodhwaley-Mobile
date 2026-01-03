import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {Config} from '../../Constants';
import StepProgress from '../../Components/StepProgress';

export default function OrderSuccess({navigation, route}) {
  const {orderId} = route.params;

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Order Complete</Text>
      </View>
      <View style={{marginBottom: 12}}>
        <StepProgress currentStep={3} />
      </View>
      <View style={styles.container}>
        <Text style={styles.title}>Order Placed Successfully!</Text>
        <Text style={styles.orderId}>Order ID: #{orderId}</Text>
        <Text style={styles.message}>
          Thank you for your order. We'll send you a notification when your
          order is ready.
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            navigation.reset({
              index: 0,
              routes: [{name: 'Home'}],
            });
          }}>
          <Text style={styles.buttonText}>Continue Shopping</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.trackButton]}
          onPress={() =>
            navigation.navigate('Orders', {
              screen: 'OrderDetails',
              params: {orderId},
            })
          }>
          <Text style={styles.buttonText}>Track Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 8,
    alignItems: 'center',
    gap: 10,
    padding: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: Config.font,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 12,
    color: Config.baseColor,
    fontFamily: Config.font,
  },
  orderId: {
    fontSize: 18,
    marginBottom: 20,
    color: '#666',
    fontFamily: Config.font,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    color: '#666',
    fontFamily: Config.font,
  },
  button: {
    backgroundColor: Config.baseColor,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 12,
    width: '80%',
  },
  trackButton: {
    backgroundColor: '#2c3e50',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: Config.font,
  },
});
