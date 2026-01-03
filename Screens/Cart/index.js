import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import {ArrowLeft, X, Plus, Minus, Trash} from 'phosphor-react-native';
import {useCart} from '../../hooks/useCart';
import {Config} from '../../Constants';
import withAuth from '../../HOC/withAuth';
import StepProgress from '../../Components/StepProgress';
import Counter from '../../Components/Counter/Counter';

const Cart = ({navigation}) => {
  const {cartItems, totalPrice, updateQuantity, removeFromCart} = useCart();

  const handleIncrement = item => {
    updateQuantity(item._id, item.quantity + 1);
  };

  const handleDecrement = item => {
    updateQuantity(item._id, item.quantity - 1);
  };

  const renderCartItem = item => (
    <View style={[styles.cartItem, {position: 'relative'}]} key={item._id}>
      <TouchableOpacity
        style={[styles.removeButton, {position: 'absolute', top: 0, right: 0}]}
        onPress={() => removeFromCart(item._id)}>
        <X size={18} color="#000" />
      </TouchableOpacity>
      <Image source={{uri: item.image}} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{item.price} PKR</Text>
          {item.discount > 0 && (
            <Text style={styles.discount}>{item.discount}% OFF</Text>
          )}
        </View>
        <View style={styles.actionContainer}>
          <View>
            {/* <TouchableOpacity
              style={styles.counterButton}
              onPress={() => handleDecrement(item)}>
              {item.quantity > 1 ? (
                <Minus weight="bold" size={16} color={Config.baseColor} />
              ) : (
                <Trash size={18} color={Config.baseColor} />
              )}
            </TouchableOpacity>
            <Text style={styles.quantityText}>{item.quantity}</Text>
            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => handleIncrement(item)}>
              <Plus weight="bold" size={16} color={Config.baseColor} />
            </TouchableOpacity> */}
            <Counter
              width={120}
              quantity={item.quantity}
              handleDecrement={() => handleDecrement(item)}
              handleIncrement={() => handleIncrement(item)}
            />
          </View>
        </View>
      </View>
    </View>
  );

  const renderOrderSummary = () => (
    <View style={styles.summaryCard}>
      <Text style={styles.summaryTitle}>Order Summary</Text>
      <View style={styles.summaryRow}>
        <Text>Subtotal</Text>
        <Text>${totalPrice}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text>Delivery Fee</Text>
        <Text>$5.00</Text>
      </View>
      <View style={[styles.summaryRow]}>
        <Text>Tax</Text>
        <Text>$2.50</Text>
      </View>
      <View style={[styles.summaryRow, styles.totalRow]}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalAmount}>${(totalPrice + 7.5).toFixed(2)}</Text>
      </View>
    </View>
  );

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft size={24} color={Config.baseColor} />
          </TouchableOpacity>
          <Text style={styles.headerText}>Cart</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your cart is empty</Text>
          <TouchableOpacity style={styles.shopButton}>
            <Text style={styles.shopButtonText}>Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerText}>My Cart</Text>
      </View>
      <View style={{paddingHorizontal: 0, marginBottom: 10}}>
        <StepProgress currentStep={1} />
      </View>
      <ScrollView style={styles.container}>
        <View style={styles.cartList}>{cartItems.map(renderCartItem)}</View>
        {renderOrderSummary()}
        {/* <View style={styles.recommendedSection}>
          <Text style={styles.recommendedTitle}>You May Also Like</Text>
        </View> */}
      </ScrollView>
      <TouchableOpacity
        onPress={() => navigation.navigate('Checkout')}
        style={styles.checkoutButton}>
        <Text style={styles.checkoutText}>Proceed to Checkout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default withAuth(Cart);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'row',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 20,
    fontFamily: Config.font,
  },
  cartList: {
    padding: 8,
    gap: 8,
    marginTop: 0,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    position: 'relative',
    borderRadius: 8,
    padding: 12,
    marginBottom: 0,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    fontFamily: Config.font,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: Config.baseColor,
  },
  discount: {
    marginLeft: 8,
    fontSize: 12,
    color: '#fff',
    backgroundColor: '#ff4444',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  counterContainer: {
    width: 130,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: Config.baseColor,
    justifyContent: 'space-between',
    padding: 4,
    height: 35,
  },
  counterButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    color: Config.baseColor,
    fontWeight: 'bold',
    fontSize: 14,
    marginHorizontal: 12,
  },
  removeButton: {
    padding: 8,
  },
  removeText: {
    color: '#ff4444',
    fontSize: 14,
    fontFamily: Config.font,
  },
  summaryCard: {
    backgroundColor: '#fff',
    margin: 8,
    padding: 0,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    color: '#333',
    marginTop: 12,
    marginLeft: 12,
    fontFamily: Config.font,
  },
  summaryRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    height: 50,
    alignItems: 'center',
    borderTopColor: '#9d9d9dA8',
    paddingTop: 12,
    paddingBottom: 12,
    paddingHorizontal: 12,
    justifyContent: 'space-between',
  },
  totalRow: {
    paddingTop: 12,
    marginTop: 4,
  },
  totalText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: Config.baseColor,
  },
  checkoutButton: {
    backgroundColor: Config.baseColor,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
    marginHorizontal: 12,
    marginBottom: 12,
  },
  checkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Config.font,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 16,
    fontFamily: Config.font,
  },
  shopButton: {
    backgroundColor: Config.baseColor,
    padding: 16,
    borderRadius: 8,
  },
  shopButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Config.font,
  },
  recommendedSection: {
    padding: 16,
  },
  recommendedTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#333',
    fontFamily: Config.font,
  },
});
