import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {ArrowLeft, ShoppingCart} from 'phosphor-react-native';
import styles from './styles';

const cartItems = [
  {
    name: 'Turmeric Powder (N&L)- بلدی پاؤڈر',
    qty: '1 x 100 gm',
    price: 153,
    subtotal: 153,
  },
  {
    name: 'Kabuli Chana (N&L)- کابلی چنا',
    qty: '1 x 500 gm',
    price: 293,
    subtotal: 293,
  },
  {
    name: 'Black Pepper Whole (N&L)- کالی مرچ ثابت',
    qty: '1 x 100 gm',
    price: 370,
    subtotal: 370,
  },
  {
    name: 'White Cumin Seed (N&L)- سفید زیرہ',
    qty: '1 x 100 gm',
    price: 360,
    subtotal: 360,
  },
  {
    name: 'Cucumber 450 - 500g - کھیرا',
    qty: '1 x 1 unit',
    price: 46,
    subtotal: 46,
  },
  {
    name: 'Tamarind imli (N&L)- املی',
    qty: '2 x 100 gm',
    price: 75,
    subtotal: 150,
  },
];

const OrderSummary = ({route, navigation}) => {
  const {orderDetail} = route.params;
  const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  const deliveryCharges = 99;
  const total = orderDetail.items.reduce(
    (sum, item) => sum + item?.product?.price * item?.quantity,
    0,
  );
  return (
    <View style={{flex: 1}}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Summary</Text>
        {/* <TouchableOpacity style={styles.cartIcon}>
          <ShoppingCart size={24} color="#f57c00" />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>6</Text>
          </View>
        </TouchableOpacity> */}
      </View>

      {/* List */}
      <ScrollView contentContainerStyle={{padding: 16}}>
        <View style={styles.tableHeader}>
          <Text style={[styles.tableText, {flex: 3}]}>Items</Text>
          <Text style={[styles.tableText, {flex: 1, textAlign: 'right'}]}>
            Price
          </Text>
          <Text style={[styles.tableText, {flex: 1, textAlign: 'right'}]}>
            SubTotal
          </Text>
        </View>

        {orderDetail.items.map((item, index) => (
          <View key={index} style={styles.itemRow}>
            <View style={{flex: 3}}>
              <Text style={styles.itemName}>{item?.product?.name}</Text>
              <Text style={styles.itemQty}>
                {item?.quantity} x {item?.product?.price}
              </Text>
            </View>
            <Text style={[styles.itemPrice, {flex: 1}]}>
              {item?.product?.price}
            </Text>
            <Text style={[styles.itemPrice, {flex: 1}]}>
              {item?.product?.price * item?.quantity}
            </Text>
          </View>
        ))}

        {/* Summary */}
        <View style={styles.divider} />
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>SubTotal</Text>
          <Text style={styles.summaryValue}>Rs {total}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery Charges</Text>
          <Text style={styles.summaryValue}>Rs {deliveryCharges}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total Amount</Text>
          <Text style={styles.summaryValue}>Rs {total + deliveryCharges}</Text>
        </View>
      </ScrollView>

      {/* Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.outlinedBtn}>
          <Text style={styles.outlinedText}>Load as New Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filledBtn}>
          <Text style={styles.filledText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OrderSummary;
