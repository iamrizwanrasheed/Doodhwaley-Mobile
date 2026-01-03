import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  Platform,
  TouchableWithoutFeedback,
  Modal,
} from 'react-native';
import {Avatar} from 'react-native-paper';
import Counter from '../Components/Counter/Counter';
import CustomButtonAuth from '../Components/AuthStack/CustomButton';
import {Config} from '../Constants';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  Calendar,
  CalendarBlank,
  CaretRight,
  Clock,
  List,
} from 'phosphor-react-native';
import {createSubscription} from '../Services/Subscription';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DatePicker from 'react-native-date-picker';
import TimeSlotModal from '../Components/TimeSlotModal';
import StepProgress from '../Components/StepProgress';

const SubscriptionFlow = ({route, navigation}) => {
  const {product} = route.params;
  const [loading, setLoading] = useState(false);
  const [showDeliveryDateModal, setShowDeliveryDateModal] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [subscriptionType, setSubscriptionType] = useState(null);
  const [selectedDates, setSelectedDates] = useState([]);
  const [selectedDays, setSelectedDays] = useState([]);
  const [note, setNote] = useState('');
  const [showTimeSlotModal, setShowTimeSlotModal] = useState(false);
  const [deliveryWindow, setDeliveryWindow] = useState('06:00 - 10:00 AM');
  const [startDate, setStartDate] = useState(new Date());
  const [selectedPayment, setSelectedPayment] = useState('Cash on Delivery');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const weekDays = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  const handleDateSelection = date => {
    if (selectedDates.includes(date)) {
      setSelectedDates(selectedDates.filter(d => d !== date));
    } else {
      setSelectedDates([...selectedDates, date]);
    }
  };

  const handleDaySelection = day => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter(d => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const handleStartDateSelection = (event, selectedDate) => {
    const currentDate = selectedDate || startDate;
    setShowDatePicker(false);
    setStartDate(currentDate);
  };

  const handleDecrement = () => {
    setQuantity(quantity - 1);
  };

  const handleIncrement = () => {
    setQuantity(quantity + 1);
  };

  const handleSubscribe = async () => {
    if (!startDate) {
      console.log('Error', 'Please select a start date for your subscription');
      return;
    }

    if (!address) {
      console.log('Error', 'Please enter your delivery address');
      return;
    }

    if (subscriptionType === 'monthly' && selectedDates.length === 0) {
      console.log(
        'Error',
        'Please select at least one date for monthly subscription',
      );
      return;
    }

    if (subscriptionType === 'weekly' && selectedDays.length === 0) {
      console.log(
        'Error',
        'Please select at least one day for weekly subscription',
      );
      return;
    }
    try {
      setLoading(true);
      const userId = await AsyncStorage.getItem('userId');

      const subscriptionData = {
        userId,
        productId: product?._id,
        startDate: moment(startDate).format('YYYY-MM-DD'),
        subscriptionType,
        selectedDays: selectedDays.map(day => {
          switch (day) {
            case 'Sunday':
              return 0;
            case 'Monday':
              return 1;
            case 'Tuesday':
              return 2;
            case 'Wednesday':
              return 3;
            case 'Thursday':
              return 4;
            case 'Friday':
              return 5;
            case 'Saturday':
              return 6;
            default:
              return 0;
          }
        }),
        selectedDates: selectedDates.map(date => moment(date).valueOf()),
        address,
        deliveryWindow,
        paymentMethod: selectedPayment,
        additionalNotes: note || '',
        productDetails: {
          price: product.price,
          quantity,
        },
        status: 'active',
        lastOrderDate: null,
        nextOrderDate: null,
      };

      console.log('subscriptionData', subscriptionData);
      await createSubscription(subscriptionData);
      console.log('Success', 'Subscription created successfully!');
      navigation.navigate('SubscriptionSuccess');
    } catch (error) {
      console.log('Error', error.message || 'Failed to create subscription');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (subscriptionType === 'monthly') {
      setSelectedDates([]);
    } else if (subscriptionType === 'weekly') {
      setSelectedDays([]);
    }
  }, [subscriptionType]);

  const renderTimeSlotModal = () => (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <View
        style={{
          flex: 1,
          width: '100%',
          padding: 10,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <View style={styles.labelContainer}>
          <Clock size={20} color="#333" />
          <Text style={styles.labelText}>Delivery Window</Text>
        </View>

        <TouchableOpacity
          style={styles.timeBox}
          onPress={() => {
            setShowTimeSlotModal(true);
            setDeliveryWindow('06:00 - 10:00 AM');
          }}>
          <Text style={styles.timeText}>{deliveryWindow}</Text>
          <List size={18} color="#666" />
        </TouchableOpacity>
      </View>
      {showTimeSlotModal && (
        <TimeSlotModal
          type="timeSlot"
          visible={showTimeSlotModal}
          onClose={() => setShowTimeSlotModal(false)}
          onSelect={setDeliveryWindow}
        />
      )}
    </View>
  );

  // const renderDeliveryDateModal = () => (
  //   <View style={styles.timeContainer}>
  //     <View style={styles.timeSlotContainer}>
  //       <View style={styles.labelContainer}>
  //         <Calendar size={20} color="#333" />
  //         <Text style={styles.labelText}>Delivery Day</Text>
  //       </View>

  //       <TouchableOpacity
  //         style={styles.timeBox}
  //         onPress={() => setShowDeliveryDateModal(true)}>
  //         <Text style={styles.timeText}>{deliveryDate}</Text>
  //         <List size={18} color="#666" />
  //       </TouchableOpacity>
  //     </View>
  //     <TimeSlotModal
  //       type="deliveryDate"
  //       visible={showDeliveryDateModal}
  //       onClose={() => setShowDeliveryDateModal(false)}
  //       onSelect={setDeliveryDate}
  //     />
  //   </View>
  // );

  const renderProductDetails = () => (
    <View style={styles.section}>
      <View style={styles.productHeader}>
        <Avatar.Image size={80} source={{uri: product?.image}} />
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{product?.name}</Text>
          <Text style={styles.productDescription}>{product?.description}</Text>
        </View>
      </View>
      <View style={styles.counterContainer}>
        <Text style={styles.label}>Quantity:</Text>
        <Counter
          width={120}
          quantity={quantity}
          handleDecrement={handleDecrement}
          handleIncrement={handleIncrement}
        />
      </View>
    </View>
  );

  const renderStartDateSelection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Select Start Date</Text>
      <TouchableWithoutFeedback
        style={styles.datePickerButton}
        onPress={() => setShowDatePicker(true)}>
        <View style={styles.datePickerButton}>
          <Text style={styles.datePickerButtonText}>
            {moment(startDate).format('DD MMM YYYY')}
          </Text>
          <CalendarBlank size={18} color="#666" />
        </View>
      </TouchableWithoutFeedback>
      {showDatePicker && (
        <DateTimePicker
          value={startDate}
          mode="date"
          style={{}}
          display={Platform.OS === 'ios' ? 'spinner' : 'calendar'}
          minimumDate={new Date()}
          onChange={handleStartDateSelection}
        />
        // <DatePicker
        //   date={startDate}
        //   onConfirm={date => console.log('onConfirm date', date)}
        //   onDateChange={date => console.log('onDateChange date', date)}
        //   mode="date"
        //   modal
        //   open={showDatePicker}
        //   onCancel={() => setShowDatePicker(false)}
        //   locale="en"
        //   textColor={Config.baseColor} // text color customization
        //   fadeToColor="none" // background fade color on iOS
        // />
      )}
    </View>
  );

  const renderAddressInput = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Delivery Address</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your delivery address"
        value={address}
        onChangeText={setAddress}
        multiline
      />
    </View>
  );

  const renderSubscriptionType = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Subscription Type</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            subscriptionType === 'monthly' && styles.selectedButton,
          ]}
          onPress={() => setSubscriptionType('monthly')}>
          <Text
            style={[
              styles.buttonText,
              subscriptionType === 'monthly' && styles.selectedButtonText,
            ]}>
            Monthly
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.typeButton,
            subscriptionType === 'weekly' && styles.selectedButton,
          ]}
          onPress={() => setSubscriptionType('weekly')}>
          <Text
            style={[
              styles.buttonText,
              subscriptionType === 'weekly' && styles.selectedButtonText,
            ]}>
            Days of Week
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.typeButton,
            subscriptionType === 'daily' && styles.selectedButton,
          ]}
          onPress={() => setSubscriptionType('daily')}>
          <Text
            style={[
              styles.buttonText,
              subscriptionType === 'daily' && styles.selectedButtonText,
            ]}>
            Daily
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderDateSelection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Select Dates</Text>
      <View style={styles.datesContainer}>
        {Array.from({length: 30}, (_, i) => {
          const date = moment().add(i, 'days');
          return (
            <TouchableOpacity
              key={i}
              style={[
                styles.dateButton,
                selectedDates.includes(date.format('YYYY-MM-DD')) &&
                  styles.selectedDate,
              ]}
              onPress={() => handleDateSelection(date.format('YYYY-MM-DD'))}>
              <Text style={styles.dateText}>{date.format('D')}</Text>
              <Text style={styles.dateText}>{date.format('MMM')}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  const renderDaySelection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Select Days</Text>
      <View style={styles.daysContainer}>
        {weekDays.map((day, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.dayButton,
              selectedDays.includes(day) && styles.selectedDay,
            ]}
            onPress={() => handleDaySelection(day)}>
            <Text style={styles.dayText}>{day}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderNoteInput = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Additional Notes</Text>
      <TextInput
        style={[styles.input, styles.noteInput]}
        placeholder="Add any special instructions"
        value={note}
        onChangeText={setNote}
        multiline
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <StepProgress currentStep={2} type="subscription" />
      <ScrollView>
        {/* {renderProductDetails()} */}
        {renderSubscriptionType()}
        {renderAddressInput()}
        {renderTimeSlotModal()}
        {subscriptionType === 'monthly' && renderDateSelection()}
        {subscriptionType === 'weekly' && renderDaySelection()}
        {renderStartDateSelection()}
        {renderNoteInput()}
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
              <View
                style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
                {selectedPayment === 'Cash on Delivery' && (
                  <Image
                    source={require('../assets/images/dollar.png')}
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
      </ScrollView>
      {loading ? (
        <ActivityIndicator
          size="large"
          color={Config.baseColor}
          style={styles.loader}
        />
      ) : (
        <CustomButtonAuth
          onPress={handleSubscribe}
          title="Subscribe Now"
          style={styles.subscribeButton}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  section: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  productInfo: {
    marginLeft: 15,
    flex: 1,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 16,
    color: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Config.baseColor,
    marginBottom: 15,
  },
  timeContainer: {
    flex: 1,
    paddingHorizontal: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeSlotContainer: {
    flex: 1,
    width: '100%',
    padding: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  noteInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  typeButton: {
    flex: 1,
    padding: 6,
    marginHorizontal: 5,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: Config.baseColor,
  },
  buttonText: {
    color: '#333',
    fontSize: 16,
  },
  selectedButtonText: {
    color: 'white',
  },
  datesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dateButton: {
    width: '13%',
    aspectRatio: 0.8,
    margin: 5,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  selectedDate: {
    backgroundColor: Config.baseColor,
  },
  dateText: {
    fontSize: 12,
    color: '#333',
  },
  selectedDateText: {
    color: 'white',
  },
  dayNameText: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
  daysContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dayButton: {
    width: '30%',
    padding: 10,
    margin: 5,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  selectedDay: {
    backgroundColor: Config.baseColor,
  },
  dayText: {
    fontSize: 16,
    color: '#333',
  },
  subscribeButton: {
    margin: 20,
    width: '90%',
    borderRadius: 7,
  },
  datePickerButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    backgroundColor: 'transparent',
  },
  datePickerButtonText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'left',
  },
  loader: {
    marginVertical: 20,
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

export default SubscriptionFlow;
