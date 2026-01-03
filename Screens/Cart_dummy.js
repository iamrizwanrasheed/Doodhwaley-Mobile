import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import Error from '../SVGs/404';
import {Paragraph} from 'react-native-paper';
import {Config} from '../Constants';
import Header from '../Components/Header';
import {useCart} from '../hooks/useCart';

const {width} = Dimensions.get('window');

export default function Cart({navigation}) {
  const {cartItems, updateQuantity, removeFromCart, totalItems, totalPrice} =
    useCart();

  const renderCartItem = item => (
    <View key={item._id} style={styles.cartItem}>
      <View style={styles.itemDetails}>
        <View style={styles.imageContainer}>
          <Image source={{uri: item.image}} style={styles.productImage} />
        </View>
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productDescription}>{item.description}</Text>
          <Text style={styles.productPrice}>${item.price}</Text>
          <Text style={styles.productCategory}>Category: {item.category}</Text>
          <Text style={styles.productStock}>In Stock: {item.stock}</Text>
          <View style={styles.quantityControls}>
            <TouchableOpacity
              onPress={() => updateQuantity(item._id, item.quantity - 1)}
              style={styles.quantityButton}>
              <Text style={styles.quantityButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.quantity}>{item.quantity}</Text>
            <TouchableOpacity
              onPress={() => updateQuantity(item._id, item.quantity + 1)}
              style={styles.quantityButton}>
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.itemTotal}>
            Item Total: ${(item.price * item.quantity).toFixed(2)}
          </Text>
          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => removeFromCart(item._id)}>
            <Text style={styles.removeButtonText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderOrderSummary = () => (
    <View style={styles.orderSummary}>
      <Text style={styles.summaryTitle}>Order Summary</Text>
      <View style={styles.summaryRow}>
        <Text>Items ({totalItems})</Text>
        <Text>${totalPrice.toFixed(2)}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text>Discount</Text>
        <Text>-${(totalPrice * 0.1).toFixed(2)}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text>Shipping</Text>
        <Text>$5.00</Text>
      </View>
      <View style={[styles.summaryRow, styles.total]}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalAmount}>
          ${(totalPrice - totalPrice * 0.1 + 5).toFixed(2)}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.checkoutButton}
        onPress={() => navigation.navigate('Checkout')}>
        <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
      </TouchableOpacity>
    </View>
  );

  const renderProductList = () => (
    <View style={styles.productList}>
      <Text style={styles.productListTitle}>You May Also Like</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {/* Sample products - replace with actual product data */}
        {[1, 2, 3, 4].map(i => (
          <TouchableOpacity
            key={i}
            style={styles.productCard}
            onPress={() =>
              navigation.navigate('ProductDetail', {productId: i})
            }>
            <Image
              source={{uri: 'https://via.placeholder.com/150'}}
              style={styles.productCardImage}
            />
            <Text style={styles.productCardName}>Product {i}</Text>
            <Text style={styles.productCardPrice}>$99.99</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  if (!cartItems.length) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="My Cart" navigation={navigation} />
        <View style={styles.emptyCart}>
          <Error width={200} height={200} />
          <Paragraph style={styles.emptyText}>
            Currently, There are no Items in the Cart
          </Paragraph>
          {renderProductList()}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="My Cart" navigation={navigation} />
      <ScrollView style={styles.scrollView}>
        <View style={styles.cartItemsContainer}>
          {cartItems.map(renderCartItem)}
        </View>
        {renderOrderSummary()}
        {renderProductList()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  cartItemsContainer: {
    padding: 16,
  },
  cartItem: {
    flexDirection: 'column',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 12,
  },
  itemDetails: {
    flexDirection: 'row',
  },
  imageContainer: {
    width: 100,
    height: 100,
    marginRight: 12,
  },
  productImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: 18,
    fontFamily: Config.font,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    fontFamily: Config.font,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Config.baseColor,
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    fontFamily: Config.font,
  },
  productStock: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    fontFamily: Config.font,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  quantityButton: {
    width: 30,
    height: 30,
    backgroundColor: Config.baseColor,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  quantity: {
    marginHorizontal: 15,
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Config.baseColor,
  },
  removeButton: {
    backgroundColor: '#ff4444',
    padding: 8,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 8,
  },
  removeButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  orderSummary: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    fontFamily: Config.font,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  total: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 8,
    marginTop: 8,
  },
  totalText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Config.baseColor,
  },
  checkoutButton: {
    backgroundColor: Config.baseColor,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  checkoutButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: Config.font,
  },
  emptyCart: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    fontFamily: Config.font,
    marginBottom: 20,
  },
  productList: {
    padding: 16,
  },
  productListTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    fontFamily: Config.font,
  },
  productCard: {
    width: 150,
    marginRight: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  productCardImage: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginBottom: 8,
  },
  productCardName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
    fontFamily: Config.font,
  },
  productCardPrice: {
    fontSize: 14,
    color: Config.baseColor,
    fontWeight: 'bold',
  },
});
