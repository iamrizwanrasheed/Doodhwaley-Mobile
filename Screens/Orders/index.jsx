import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableWithoutFeedback,
  ActivityIndicator,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {CaretRight} from 'phosphor-react-native';
import {getUserOrders} from '../../Services/Order';
import {Config} from '../../Constants';
import styles from './styles';
import DateSlider from '../../Components/DateSlider';
import withAuth from '../../HOC/withAuth';
import {useOrders} from '../../hooks/OrdersContext';

function Orders({navigation}) {
  const {orders: ordersList, setOrdersList, cancelOrder} = useOrders();
  const [selectedTab, setSelectedTab] = useState('all');
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const response = await getUserOrders();
      console.log('Orders fetched successfully:', response.orders);
      setOrdersList(response.orders);
      setOrders(response.orders);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = status => {
    switch (status?.toLowerCase()) {
      case 'order_placed':
        return '#f1c40f';
      case 'confirmed':
        return '#3498db';
      case 'in_progress':
        return '#2ecc71';
      case 'dispatched':
        return '#2ecc71';
      case 'delivered':
        return '#2ecc71';
      case 'declined':
        return '#e74c3c';
      default:
        return '#95a5a6';
    }
  };

  const getStatusText = status => {
    switch (status?.toLowerCase()) {
      case 'order_placed':
        return 'Order Placed';
      case 'confirmed':
        return 'Confirmed';
      case 'in_progress':
        return 'In Progress';
      case 'dispatched':
        return 'Dispatched';
      case 'delivered':
        return 'Delivered';
      case 'declined':
        return 'Declined';
      default:
        return 'Pending';
    }
  };

  const renderOrderItem = ({item}) => (
    <TouchableWithoutFeedback
      onPress={() => navigation.navigate('OrderDetail', {orderDetails: item})}>
      <View style={styles.card}>
        <Text style={styles.row}>
          <Text style={styles.label}>Order Date: </Text>
          <Text style={styles.value}>{item?.orderDate?.split('T')[0]}</Text>
        </Text>

        <Text style={styles.row}>
          <Text style={styles.label}>Order #: </Text>
          <Text style={styles.valueBold}>{item?._id?.slice(15)}</Text>
        </Text>

        <Text style={styles.row}>
          <Text style={styles.label}>Order Status: </Text>
          <Text
            style={[
              styles.statusDeclined,
              {color: getStatusColor(item?.status)},
            ]}>
            {getStatusText(item?.status)}
          </Text>
        </Text>

        <Text style={styles.row}>
          <Text style={styles.label}>Payment Mode: </Text>
          <Text style={styles.value}>CoD</Text>
        </Text>

        <Text style={styles.row}>
          <Text style={styles.label}>Total Price: </Text>
          <Text style={styles.valueBold}>Rs {item?.totalAmount}</Text>
        </Text>

        {/* Optional icon on the right */}
        <CaretRight
          size={20}
          color="#f58220"
          weight="bold"
          style={styles.icon}
        />
      </View>
    </TouchableWithoutFeedback>
  );

  useEffect(() => {
    const handleFilterOrder = date => {
      const filtered = ordersList.filter(order => {
        const orderDate = new Date(order.orderDate).toLocaleDateString() ?? '-';

        return orderDate === date?.toLocaleDateString() && order;
      });
      setFilteredOrders(filtered);
    };

    handleFilterOrder(selectedDate);
  }, [selectedDate, ordersList, selectedTab]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Config.baseColor} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadOrders}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            selectedTab === 'all' && styles.activeTab,
            styles.firstTab,
          ]}
          onPress={() => setSelectedTab('all')}>
          <Text
            style={[
              styles.tabText,
              selectedTab === 'all' && styles.activeTabText,
            ]}>
            All Orders
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            selectedTab === 'byDate' && styles.activeTab,
            styles.lastTab,
          ]}
          onPress={() => setSelectedTab('byDate')}>
          <Text
            style={[
              styles.tabText,
              selectedTab === 'byDate' && styles.activeTabText,
            ]}>
            Orders By Date
          </Text>
        </TouchableOpacity>
      </View>
      {selectedTab === 'byDate' && (
        <View style={styles.dateContainer}>
          <DateSlider
            date={date => {
              setSelectedDate(date);
            }}
          />
        </View>
      )}
      {/* <View style={{flex: 1, paddingTop: 20}}> */}
      <FlatList
        data={selectedTab === 'all' ? ordersList : filteredOrders}
        renderItem={renderOrderItem}
        keyExtractor={item => item._id}
        contentContainerStyle={{paddingBottom: 20, paddingTop: 10}}
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text style={styles.emptyText}>No orders found</Text>
          </View>
        }
      />
      {/* </View> */}
    </SafeAreaView>
  );
}

export default withAuth(Orders);
