import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ToastAndroid,
  Modal,
  Image,
} from 'react-native';
import {useCart} from '../../hooks/useCart';
import {createOrder} from '../../Services/Order';
import {Config} from '../../Constants';
import {
  ArrowLeft,
  Calendar,
  CalendarX,
  CaretRight,
  Clock,
  List,
} from 'phosphor-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TimeSlotModal from '../../Components/TimeSlotModal';
import StepProgress from '../../Components/StepProgress';

export default function Checkout({navigation}) {
  const {cartItems, totalPrice, clearCart} = useCart();
  const [loading, setLoading] = useState(false);
  const [showTimeSlotModal, setShowTimeSlotModal] = useState(false);
  const [deliveryWindow, setDeliveryWindow] = useState('');
  const [showDeliveryDateModal, setShowDeliveryDateModal] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('Cash on Delivery');
  const [address, setAddress] = useState({
    street: 'test',
    city: 'test',
    state: 'test',
    zipCode: 'test',
    phone: 'test',
  });

  const deliveryFee = 5.0;
  const tax = 2.5;
  const totalAmount = totalPrice + deliveryFee + tax;

  const handlePlaceOrder = async () => {
    const userId = await AsyncStorage.getItem('userId');
    if (
      !address.street ||
      !address.city ||
      !address.state ||
      !address.zipCode
    ) {
      Alert.alert('Error', 'Please fill in all address fields');
      return;
    }

    setLoading(true);
    try {
      if (!deliveryWindow) {
        ToastAndroid.show(
          'Please select a delivery window',
          ToastAndroid.SHORT,
        );
        return;
      }
      // Format data exactly as per your backend model
      const orderData = {
        user: userId,
        items: cartItems.map(item => ({
          _id: item._id, // This should be the product ID from your database
          quantity: parseInt(item.quantity),
          price: parseFloat(item.price),
        })),
        deliveryWindow: deliveryWindow,
        deliveryDate: deliveryDate,
        totalAmount: parseFloat(totalPrice + deliveryFee + tax),
        shippingAddress: {
          street: address.street,
          city: address.city,
          state: address.state,
          zipCode: address.zipCode,
          country: 'India',
        },
        paymentMethod: selectedPayment,
      };

      // console.log('Sending order data:', orderData);

      const response = await createOrder(orderData);
      console.log('Order response:', response);

      if (response && response.success) {
        clearCart();
        navigation.navigate('OrderSuccess', {
          orderId: response.order._id,
        });
      } else {
        throw new Error(response.message || 'Failed to create order');
      }
    } catch (error) {
      Alert.alert(
        'Order Creation Failed',
        error.message || 'Something went wrong while placing your order',
      );
    } finally {
      setLoading(false);
    }
  };

  const renderTimeSlotModal = () => (
    <View style={styles.timeContainer}>
      <View style={styles.timeSlotContainer}>
        <View style={styles.labelContainer}>
          <Clock size={20} color="#333" />
          <Text style={styles.labelText}>Delivery Window</Text>
        </View>

        <TouchableOpacity
          style={styles.timeBox}
          onPress={() => setShowTimeSlotModal(true)}>
          <Text style={styles.timeText}>{deliveryWindow}</Text>
          <List size={18} color="#666" />
        </TouchableOpacity>
      </View>
      <TimeSlotModal
        type="timeSlot"
        visible={showTimeSlotModal}
        onClose={() => setShowTimeSlotModal(false)}
        onSelect={setDeliveryWindow}
      />
    </View>
  );

  const renderDeliveryDateModal = () => (
    <View style={styles.timeContainer}>
      <View style={styles.timeSlotContainer}>
        <View style={styles.labelContainer}>
          <Calendar size={20} color="#333" />
          <Text style={styles.labelText}>Delivery Day</Text>
        </View>

        <TouchableOpacity
          style={styles.timeBox}
          onPress={() => setShowDeliveryDateModal(true)}>
          <Text style={styles.timeText}>{deliveryDate}</Text>
          <List size={18} color="#666" />
        </TouchableOpacity>
      </View>
      <TimeSlotModal
        type="deliveryDate"
        visible={showDeliveryDateModal}
        onClose={() => setShowDeliveryDateModal(false)}
        onSelect={setDeliveryDate}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
      </View>
      <View style={{marginBottom: 12}}>
        <StepProgress currentStep={2} />
      </View>
      <ScrollView style={styles.container}>
        <View style={styles.section}>
          {renderDeliveryDateModal()}
          {renderTimeSlotModal()}
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Delivery Address Section Will here
          </Text>
        </View>
        {/* <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Street Address"
            value={address.street}
            onChangeText={text => setAddress({...address, street: text})}
          />
          <TextInput
            style={styles.input}
            placeholder="City"
            value={address.city}
            onChangeText={text => setAddress({...address, city: text})}
          />
          <TextInput
            style={styles.input}
            placeholder="State"
            value={address.state}
            onChangeText={text => setAddress({...address, state: text})}
          />
          <TextInput
            style={styles.input}
            placeholder="ZIP Code"
            value={address.zipCode}
            onChangeText={text => setAddress({...address, zipCode: text})}
            keyboardType="numeric"
          />
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            value={address.phone}
            onChangeText={text => setAddress({...address, phone: text})}
            keyboardType="phone-pad"
          />
        </View> */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          {cartItems.map(item => (
            <View key={item._id} style={styles.orderItem}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemQuantity}>x{item.quantity}</Text>
              <Text style={styles.itemPrice}>
                ${(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.totalSection}>
          <View style={styles.row}>
            <Text>Subtotal</Text>
            <Text>${totalPrice.toFixed(2)}</Text>
          </View>
          <View style={styles.row}>
            <Text>Delivery Fee</Text>
            <Text>${deliveryFee.toFixed(2)}</Text>
          </View>
          <View style={styles.row}>
            <Text>Tax</Text>
            <Text>${tax.toFixed(2)}</Text>
          </View>
          <View style={[styles.row, styles.totalRow]}>
            <Text style={styles.totalText}>Total</Text>
            <Text style={styles.totalAmount}>${totalAmount.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>
      <View style={{marginHorizontal: 10, marginTop: 12}}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '600',
            color: Config.baseColor,
            fontFamily: Config.font,
            marginBottom: 12,
          }}>
          Select Payment Method
        </Text>
        <TouchableOpacity
          style={styles.paymentMethod}
          onPress={() => setShowPaymentModal(true)}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
              {selectedPayment === 'Cash on Delivery' && (
                <Image
                  source={require('../../assets/images/dollar.png')}
                  style={{width: 20, height: 20}}
                />
              )}
              <Text style={styles.paymentMethodText}>
                {selectedPayment || 'Cash on Delivery'}
              </Text>
            </View>
            <CaretRight size={20} weight="bold" color="#333" />
          </View>
        </TouchableOpacity>

        <Modal
          visible={showPaymentModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowPaymentModal(false)}>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowPaymentModal(false)}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Select Payment Method</Text>

              <TouchableOpacity
                style={styles.paymentOption}
                onPress={() => {
                  setSelectedPayment('Cash on Delivery');
                  setShowPaymentModal(false);
                }}>
                <Text style={styles.paymentOptionText}>
                  Cash on Delivery (COD)
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.paymentOption}
                onPress={() => {
                  Alert.alert(
                    'Coming Soon',
                    'Online Payment is not available yet',
                  );
                  // setSelectedPayment('Online Payment');
                  setShowPaymentModal(false);
                }}>
                <Text style={styles.paymentOptionText}>Online Payment</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
      <TouchableOpacity
        style={[styles.placeOrderButton, loading && styles.disabledButton]}
        onPress={handlePlaceOrder}
        disabled={loading}>
        <Text style={styles.placeOrderText}>
          {loading ? 'Placing Order...' : 'Place Order'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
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
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 10,
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#333',
    fontFamily: Config.font,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    fontFamily: Config.font,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  itemName: {
    flex: 2,
    fontSize: 16,
    fontFamily: Config.font,
  },
  itemQuantity: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontFamily: Config.font,
  },
  itemPrice: {
    flex: 1,
    textAlign: 'right',
    fontSize: 16,
    fontFamily: Config.font,
  },
  totalSection: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 16,
    borderRadius: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  timeContainer: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  timeSlotContainer: {
    flex: 1,
    width: '100%',
    padding: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 8,
    marginTop: 8,
  },
  totalText: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: Config.font,
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: Config.baseColor,
    fontFamily: Config.font,
  },
  placeOrderButton: {
    backgroundColor: Config.baseColor,
    margin: 16,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.7,
  },
  placeOrderText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    fontFamily: Config.font,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  labelText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 5,
  },
  timeBox: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
  },
  paymentMethod: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 0,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  paymentMethodText: {
    fontSize: 18,
    fontWeight: '400',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    width: '100%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  paymentOption: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 8,
  },
  paymentOptionText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Config.font,
  },
  paymentOptionSelected: {
    backgroundColor: Config.baseColor,
    color: '#fff',
  },
});
