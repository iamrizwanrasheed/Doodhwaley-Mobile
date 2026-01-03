import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {Config} from '../../Constants';
import StepProgress from '../../Components/StepProgress';

const SubscriptionSuccess = ({navigation}) => {
  return (
    <View style={styles.container}>
      <StepProgress currentStep={3} type="subscription" />
      <View style={styles.content}>
        <Text style={styles.emoji}>🎉</Text>
        <Text style={styles.title}>Subscription Successful!</Text>
        <Text style={styles.subtitle}>
          Your subscription has been created successfully. You will receive your
          orders according to your selected schedule.
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate('Home')}
        style={styles.button}>
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 64,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Config.baseColor,
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  button: {
    width: '90%',
    alignSelf: 'center',
    marginBottom: 20,
    backgroundColor: Config.baseColor,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SubscriptionSuccess;
