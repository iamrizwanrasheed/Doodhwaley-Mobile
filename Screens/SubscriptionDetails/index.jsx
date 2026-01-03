import React, {useState} from 'react';
import {View, Text, Image, TouchableOpacity, ScrollView} from 'react-native';
import styles from './styles';
import {Trash, Alarm, MapPin, CreditCard, Truck} from 'phosphor-react-native';
import {CaretLeft} from 'phosphor-react-native';

const SubscriptionDetails = ({route, navigation}) => {
  const {subscription} = route.params;
  const [showMore, setShowMore] = useState(false);
  console.log('RIZWAN :: subscription', subscription);

  const deliveries = [
    'Sun, 11 May, 2025',
    'Mon, 12 May, 2025',
    'Tue, 13 May, 2025',
    'Wed, 14 May, 2025',
    'Thu, 15 May, 2025',
    'Fri, 16 May, 2025', // extra to test "Show more"
  ];

  const visibleDeliveries = showMore ? deliveries : deliveries.slice(0, 5);
  const renderHeader = () => {
    return (
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation?.goBack()}
          style={styles.backButton}>
          <CaretLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Subscription Details</Text>
      </View>
    );
  };

  return (
    <ScrollView>
      <View style={styles.container}>
        {/* Order Header */}
        {renderHeader()}
        <View style={styles.detailsContainer}>
          <View style={styles.orderHeader}>
            <Text style={styles.orderText}>
              Order ID :{' '}
              <Text style={styles.orderId}>
                {subscription?._id?.split('').slice(0, 10)}
              </Text>
            </Text>
            <TouchableOpacity>
              <View style={styles.deleteBtn}>
                <Trash size={20} color="#000" />
              </View>
            </TouchableOpacity>
          </View>

          {/* Time Slot and Delivery Info */}
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Alarm size={18} color="#888" />
              <Text style={styles.infoText}>
                {' '}
                {subscription?.deliveryWindow?.includes('AM')
                  ? 'Morning'
                  : 'Afternoon'}{' '}
                ({subscription?.deliveryWindow})
              </Text>
            </View>
            <Text style={styles.label}>Delivery Address</Text>
            <View style={styles.infoRow}>
              <MapPin size={18} color="#888" />
              <Text style={styles.infoText}>{subscription?.address}</Text>
            </View>
            <Text style={styles.label}>Payment method</Text>
            <View style={styles.infoRow}>
              <CreditCard size={18} color="#888" />{' '}
              <Text style={styles.infoText}>{subscription?.paymentMethod}</Text>
            </View>
          </View>

          {/* Products Section */}
          <Text style={styles.sectionTitle}>Products</Text>

          <View style={styles.productCard}>
            <Image
              source={{uri: subscription?.productId?.image}}
              style={styles.productImage}
            />
            <View style={styles.productInfo}>
              <Text style={styles.productTitle}>
                {subscription?.productId?.name}
              </Text>
              <Text style={styles.subText}>Qty 1 / Per Delivery</Text>
              <View style={styles.priceRow}>
                <Text style={styles.newPrice}>
                  PKR {subscription?.productId?.price}
                </Text>
                <Text style={styles.oldPrice}>
                  PKR {subscription?.productId?.price}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.dashedLine} />

          {/* Delivery Info Summary */}
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Number of Deliveries</Text>
              <Text style={styles.boldText}>
                {subscription?.numberOfDeliveries}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>From</Text>
              <Text style={styles.boldText}>
                {subscription?.startDate?.split('T')[0] &&
                  new Date(subscription?.startDate).toLocaleDateString()}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>To</Text>
              <Text style={styles.boldText}>
                {subscription?.endDate?.split('T')[0] &&
                  new Date(subscription?.endDate).toLocaleDateString()}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Frequency</Text>
              <Text style={styles.boldText}>
                {subscription?.subscriptionType}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Total</Text>
              <Text style={styles.totalPrice}>
                PKR {subscription?.productId?.price}
              </Text>
            </View>
          </View>
        </View>
        {/* <View style={styles.historyContainer}>
          <Text style={styles.historyHeader}>Delivery History</Text>

          {visibleDeliveries.map((date, index) => (
            <View key={index}>
              <View style={styles.row}>
                <Text style={styles.historyLabel}>Delivery Date</Text>
                <Text style={styles.dateText}>{date}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.historyLabel}>Status</Text>
                <View style={styles.statusBadge}>
                  <Truck size={16} color="#e09000" />
                  <Text style={styles.statusText}> Order Received</Text>
                </View>
              </View>

              {index < visibleDeliveries.length - 1 && (
                <View style={styles.divider} />
              )}
            </View>
          ))}

          {deliveries.length > 5 && (
            <TouchableOpacity onPress={() => setShowMore(!showMore)}>
              <Text style={styles.showMore}>
                {showMore ? 'Show less ▲' : 'Show more ▼'}
              </Text>
            </TouchableOpacity>
          )}
        </View> */}
      </View>
    </ScrollView>
  );
};

export default SubscriptionDetails;
