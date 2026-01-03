import React, {useEffect, useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity} from 'react-native';
import styles from './styles';
import {ArrowLeft, ShoppingCart} from 'phosphor-react-native';
import {cancelOrder, getOrderHistory} from '../../Services/Order';
import Checkbox from '../../Components/Checkbox';
import CancelOrderModal from '../../Components/CancelOrderModal';
import {useOrders} from '../../hooks/OrdersContext';

const statusSteps = [
  {label: 'Order Placed', time: '9:37 PM', completed: true},
  {label: 'Confirmed', time: '9:55 PM', completed: true},
  {label: 'In Progress', time: '', completed: false},
  {label: 'Dispatched', time: '', completed: false},
  {label: 'Delivered', time: '', completed: false},
];

const OrderDetailScreen = ({navigation, route}) => {
  const {orderDetails} = route.params;
  const {orders, setOrdersList, cancelOrder: cancelOrderContext} = useOrders();

  const [detail, setDetail] = useState(orderDetails);
  const [orderHistory, setOrderHistory] = useState([]);
  const [orderStatus, setOrderStatus] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const getOrderCancelReason = reason => {
    const reasons = {
      mistake: 'Placed order by mistake',
      missedItems: 'Missed some items so I will place another order.',
      forgotPromo: 'Forgot to apply promo so I will place another order.',
      other: 'Other',
    };
    return reasons[reason];
  };
  const labelMap = {
    orderPlaced: 'Order Placed',
    confirmed: 'Confirmed',
    inProgress: 'In Progress',
    dispatched: 'Dispatched',
    delivered: 'Delivered',
  };
  const loadOrderHistory = async () => {
    const response = await getOrderHistory(orderDetails?._id);
    setOrderHistory(response);
  };

  useEffect(() => {
    loadOrderHistory();
  }, []);

  useEffect(() => {
    if (orderDetails) {
      setDetail(orderDetails);
    }
  }, [orderDetails]);

  const handleOrderCancel = value => {
    cancelOrder(detail?._id, {
      notes: getOrderCancelReason(value),
    })?.then(res => {
      if (res?.success) {
        // Find and update the order in the orders list
        const updatedOrders = orders.map(order =>
          order._id === detail._id ? res.order : order,
        );
        setOrdersList(updatedOrders);
        setDetail(res?.order);
      }
    });
  };

  useEffect(() => {
    if (orderHistory?.statusHistory?.[0]?.timestamps) {
      const statusSteps = Object.entries(
        orderHistory?.statusHistory?.[0]?.timestamps,
      ).map(([key, value]) => ({
        label: labelMap[key],
        time: value
          ? new Date(value).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })
          : '',
        completed: Boolean(value),
      }));
      setOrderStatus(statusSteps);
    }
  }, [orderHistory, labelMap]);

  return (
    <View style={{flex: 1}}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Detail</Text>
        {/* <TouchableOpacity style={styles.cartIcon}>
          <ShoppingCart size={24} color="#f57c00" />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>6</Text>
          </View>
        </TouchableOpacity> */}
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 16,
          backgroundColor: 'rgba(255, 255, 255, 0.6)',
          gap: 16,
        }}>
        {/* Order ID and Cancel */}
        <View style={styles.rowBetween}>
          <Text style={styles.orderId}>
            {detail?.status === 'declined'
              ? `This order has been declined`
              : `Order #: ${orderDetails?._id?.slice(14)}`}
          </Text>
          {detail?.status !== 'declined' && (
            <TouchableOpacity
              onPress={() => {
                setIsModalVisible(true);
              }}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          )}
        </View>
        {/* Vertical Progress */}
        <View style={styles.trackerWrapper}>
          {detail?.status !== 'declined' &&
            orderStatus.map((step, index) => (
              <View style={styles.stepRow} key={index}>
                <View style={styles.stepCol}>
                  <View
                    style={[
                      styles.circle,
                      {backgroundColor: step.completed ? '#2e7d72' : '#ccc'},
                    ]}
                  />
                  {index !== orderStatus.length - 1 && (
                    <View style={styles.verticalLine} />
                  )}
                </View>
                <View style={styles.stepTextCol}>
                  <Text style={styles.stepLabel}>{step.label}</Text>
                  {step.time ? (
                    <Text style={styles.stepTime}>{step.time}</Text>
                  ) : null}
                </View>
              </View>
            ))}
        </View>

        {/* Order Info */}
        <View style={styles.orderInfo}>
          <Text style={styles.infoRow}>
            <Text style={styles.bold}>Order Date:</Text>{' '}
            {orderDetails?.orderDate?.split('T')[0]}
          </Text>
          <Text style={styles.infoRow}>
            <Text style={styles.bold}>Total Price:</Text> Rs{' '}
            {orderDetails?.totalAmount}
          </Text>
          <Text style={styles.infoRow}>
            <Text style={styles.bold}>Payment Mode:</Text>{' '}
            {orderDetails?.paymentMethod}
          </Text>
          <Text style={styles.infoRow}>
            <Text style={styles.bold}>Delivery Time Slot:</Text>{' '}
            {orderDetails?.deliveryWindow}
          </Text>
          <Text style={styles.infoRow}>
            <Text style={styles.bold}>Delivery Date:</Text>{' '}
            {orderDetails?.deliveryDate}
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.outlinedBtn}
          onPress={() =>
            navigation?.navigate('OrderDetailScreen', {
              orderDetail: orderDetails,
            })
          }>
          <Text style={styles.outlinedText}>Order summary</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filledBtn}>
          <Text style={styles.filledText}>Get help</Text>
        </TouchableOpacity>
      </View>

      <CancelOrderModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onSubmit={handleOrderCancel}
        orderId={orderDetails?._id}
      />
    </View>
  );
};

export default OrderDetailScreen;
